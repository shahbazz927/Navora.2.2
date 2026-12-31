import { describe, expect, it, vi } from "vitest";
import {
  buildGenerationConfig,
  classifyGeminiFailure,
  createAiMentorHandler,
  parseGeminiResponse,
  type EnvReader,
  type LoggerLike,
  type SupabaseAdminLike,
} from "../../supabase/functions/ai-mentor/handler";

const TEST_QUESTION = "How should I prepare for a campus placement interview?";
const TEST_API_KEY = "test-secret-gemini-key";

function makeEnv(overrides: Record<string, string> = {}): EnvReader {
  const values: Record<string, string> = {
    GEMINI_API_KEY: TEST_API_KEY,
    GEMINI_MODEL: "gemini-2.5-flash",
    SUPABASE_URL: "https://example.supabase.co",
    SUPABASE_SERVICE_ROLE_KEY: "service-role-secret",
    ALLOWED_ORIGIN: "https://navoraedu.com,https://www.navoraedu.com",
    AI_DAILY_FREE_LIMIT: "10",
    ...overrides,
  };
  return { get: (name) => values[name] };
}

function makeAdmin(options: {
  userId?: string | null;
  usageId?: unknown;
  claimError?: { code?: string; message?: string } | null;
  deleteError?: { code?: string; message?: string } | null;
} = {}) {
  const getUser = vi.fn(async () => ({
    data: { user: options.userId ? { id: options.userId } : null },
  }));
  const rpc = vi.fn(async () => ({
    data: options.usageId === undefined ? 77 : options.usageId,
    error: options.claimError ?? null,
  }));
  const deleteEq = vi.fn(async () => ({ error: options.deleteError ?? null }));
  const deleteFn = vi.fn(() => ({ eq: deleteEq }));
  const from = vi.fn(() => ({ delete: deleteFn }));
  const admin = { auth: { getUser }, rpc, from } as unknown as SupabaseAdminLike;
  return { admin, getUser, rpc, from, deleteFn, deleteEq };
}

function makeLogger() {
  const entries: { level: string; payload: Record<string, unknown> }[] = [];
  const push = (level: string) => (message: string) => {
    entries.push({ level, payload: JSON.parse(message) as Record<string, unknown> });
  };
  const logger: LoggerLike = {
    info: push("info"),
    warn: push("warn"),
    error: push("error"),
  };
  return { logger, entries };
}

function makeRequest(body: unknown, headers: Record<string, string> = {}): Request {
  return new Request("https://example.supabase.co/functions/v1/ai-mentor", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer anon-token",
      Origin: "https://navoraedu.com",
      "x-forwarded-for": "203.0.113.10",
      ...headers,
    },
    body: JSON.stringify(body),
  });
}

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

function geminiSuccess(text: string, overrides: Record<string, unknown> = {}) {
  return {
    candidates: [
      {
        content: { role: "model", parts: [{ text }] },
        finishReason: "STOP",
        ...overrides,
      },
    ],
    usageMetadata: {
      promptTokenCount: 120,
      candidatesTokenCount: 42,
      totalTokenCount: 162,
    },
  };
}

function createHandler(options: {
  env?: Record<string, string>;
  geminiResponse?: Response | Error;
  adminOptions?: Parameters<typeof makeAdmin>[0];
} = {}) {
  const env = makeEnv(options.env);
  const adminParts = makeAdmin(options.adminOptions);
  const { logger, entries } = makeLogger();
  const fetchMock = vi.fn(async () => {
    if (options.geminiResponse instanceof Error) throw options.geminiResponse;
    return options.geminiResponse ?? jsonResponse(geminiSuccess("Start with one small project."));
  });
  const handler = createAiMentorHandler({
    env,
    fetchImpl: fetchMock as unknown as typeof fetch,
    createAdmin: () => adminParts.admin,
    logger,
  });
  return { handler, fetchMock, logger, entries, ...adminParts };
}

describe("ai-mentor Gemini parsing and configuration", () => {
  it("builds thinking config supported by the selected model", () => {
    expect(buildGenerationConfig("gemini-2.5-flash")).toEqual({
      temperature: 0.4,
      maxOutputTokens: 1024,
      thinkingConfig: { thinkingBudget: 0 },
    });
    expect(buildGenerationConfig("gemini-2.5-flash-lite")).toEqual({
      temperature: 0.4,
      maxOutputTokens: 1024,
      thinkingConfig: { thinkingBudget: 0 },
    });
    expect(buildGenerationConfig("gemini-2.5-pro")).toEqual({
      temperature: 0.4,
      maxOutputTokens: 2048,
      thinkingConfig: { thinkingBudget: 128 },
    });
    expect(buildGenerationConfig("gemini-2.0-flash")).toEqual({
      temperature: 0.4,
      maxOutputTokens: 2048,
    });
  });

  it("parses real Gemini candidate structures and ignores thought parts", () => {
    const summary = parseGeminiResponse({
      candidates: [
        {
          content: {
            role: "model",
            parts: [
              { text: "internal reasoning", thought: true },
              { text: "Start by listing " },
              { text: "two target roles." },
            ],
          },
          finishReason: "STOP",
        },
      ],
      usageMetadata: {
        thoughtsTokenCount: 15,
        candidatesTokenCount: 12,
      },
    });
    expect(summary.text).toBe("Start by listing two target roles.");
    expect(summary.candidateCount).toBe(1);
    expect(summary.textPartCount).toBe(2);
    expect(summary.finishReason).toBe("STOP");
    expect(summary.blockReason).toBeNull();
    expect(summary.hasText).toBe(true);
    expect(summary.thoughtsTokenCount).toBe(15);
    expect(summary.candidatesTokenCount).toBe(12);
  });

  it("classifies safety, recitation, max-token, and empty finish reasons", () => {
    expect(
      classifyGeminiFailure(
        parseGeminiResponse({ promptFeedback: { blockReason: "SAFETY" } }),
      )?.reason,
    ).toBe("SAFETY");
    expect(
      classifyGeminiFailure(
        parseGeminiResponse({
          candidates: [{ content: { parts: [] }, finishReason: "SAFETY" }],
        }),
      )?.reason,
    ).toBe("SAFETY");
    expect(
      classifyGeminiFailure(
        parseGeminiResponse({
          candidates: [{ content: { parts: [] }, finishReason: "RECITATION" }],
        }),
      )?.reason,
    ).toBe("RECITATION");
    expect(
      classifyGeminiFailure(
        parseGeminiResponse({
          candidates: [{ content: { parts: [] }, finishReason: "MAX_TOKENS" }],
        }),
      )?.reason,
    ).toBe("MAX_TOKENS");
    expect(classifyGeminiFailure(parseGeminiResponse({ reply: "legacy shape" }))?.reason).toBe(
      "EMPTY",
    );
  });
});

describe("ai-mentor handler", () => {
  it("returns a meaningful answer and consumes exactly one credit for a normal question", async () => {
    const ctx = createHandler({
      geminiResponse: jsonResponse(
        geminiSuccess("Pick one target role, then build one small project this week."),
      ),
    });

    const response = await ctx.handler(makeRequest({ messages: [{ role: "user", content: TEST_QUESTION }] }));
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body).toEqual({ text: "Pick one target role, then build one small project this week." });
    expect(ctx.rpc).toHaveBeenCalledTimes(1);
    expect(ctx.rpc).toHaveBeenCalledWith("claim_ai_usage", {
      p_user: null,
      p_guest: expect.any(String),
      p_limit: 10,
    });
    expect(ctx.deleteEq).not.toHaveBeenCalled();

    const [, init] = ctx.fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    const payload = JSON.parse(String(init.body)) as {
      generationConfig: {
        maxOutputTokens: number;
        thinkingConfig?: { thinkingBudget?: number };
      };
    };
    expect(payload.generationConfig.maxOutputTokens).toBe(1024);
    expect(payload.generationConfig.thinkingConfig).toEqual({ thinkingBudget: 0 });

    const serializedLogs = JSON.stringify(ctx.entries);
    expect(serializedLogs).not.toContain(TEST_QUESTION);
    expect(serializedLogs).not.toContain(TEST_API_KEY);
    expect(serializedLogs).not.toContain("service-role-secret");
    const responseLog = ctx.entries.find(
      (entry) => entry.payload.event === "ai_mentor.gemini_response",
    );
    expect(responseLog?.payload).toMatchObject({
      model: "gemini-2.5-flash",
      httpStatus: 200,
      candidateCount: 1,
      textPartCount: 1,
      finishReason: "STOP",
      blockReason: null,
      hasText: true,
    });
  });

  it("uses the signed-in user id and guest key correctly for credit claims", async () => {
    const ctx = createHandler({
      adminOptions: { userId: "user-123" },
      geminiResponse: jsonResponse(geminiSuccess("Here is one practical next step.")),
    });

    const response = await ctx.handler(makeRequest({ messages: [{ role: "user", content: TEST_QUESTION }] }));

    expect(response.status).toBe(200);
    expect(ctx.rpc).toHaveBeenCalledWith("claim_ai_usage", {
      p_user: "user-123",
      p_guest: null,
      p_limit: 10,
    });
    expect(ctx.deleteEq).not.toHaveBeenCalled();
  });

  it("returns an appropriate safety message and refunds exactly once when the prompt is blocked", async () => {
    const ctx = createHandler({
      geminiResponse: jsonResponse({ promptFeedback: { blockReason: "SAFETY" } }),
    });

    const response = await ctx.handler(makeRequest({ messages: [{ role: "user", content: TEST_QUESTION }] }));
    const body = await response.json();

    expect(response.status).toBe(502);
    expect(body.error).toContain("I can't help with that request");
    expect(ctx.rpc).toHaveBeenCalledTimes(1);
    expect(ctx.deleteEq).toHaveBeenCalledTimes(1);
    expect(ctx.deleteEq).toHaveBeenCalledWith("id", 77);
    expect(ctx.entries.filter((entry) => entry.payload.event === "ai_mentor.refunded")).toHaveLength(1);
    const responseLog = ctx.entries.find(
      (entry) => entry.payload.event === "ai_mentor.gemini_response",
    );
    expect(responseLog?.payload).toMatchObject({
      blockReason: "SAFETY",
      candidateCount: 0,
      textPartCount: 0,
      finishReason: null,
      hasText: false,
      model: "gemini-2.5-flash",
    });
  });

  it("handles SAFETY finishReason with a refund and no student-facing provider details", async () => {
    const ctx = createHandler({
      geminiResponse: jsonResponse({
        candidates: [{ content: { parts: [] }, finishReason: "SAFETY" }],
      }),
    });

    const response = await ctx.handler(makeRequest({ messages: [{ role: "user", content: TEST_QUESTION }] }));
    const body = await response.json();

    expect(response.status).toBe(502);
    expect(body.error).toBe(
      "I can't help with that request. Please ask a career, degree, or study question.",
    );
    expect(ctx.deleteEq).toHaveBeenCalledTimes(1);
  });

  it("handles RECITATION separately and refunds once", async () => {
    const ctx = createHandler({
      geminiResponse: jsonResponse({
        candidates: [{ content: { parts: [] }, finishReason: "RECITATION" }],
      }),
    });

    const response = await ctx.handler(makeRequest({ messages: [{ role: "user", content: TEST_QUESTION }] }));
    const body = await response.json();

    expect(response.status).toBe(502);
    expect(body.error).toBe(
      "The mentor couldn't create an original answer for that request. Try rephrasing it.",
    );
    expect(ctx.deleteEq).toHaveBeenCalledTimes(1);
    const responseLog = ctx.entries.find(
      (entry) => entry.payload.event === "ai_mentor.gemini_response",
    );
    expect(responseLog?.payload.finishReason).toBe("RECITATION");
  });

  it("handles MAX_TOKENS from thinking-budget exhaustion without consuming a credit", async () => {
    const ctx = createHandler({
      geminiResponse: jsonResponse({
        candidates: [
          {
            content: { parts: [] },
            finishReason: "MAX_TOKENS",
          },
        ],
        usageMetadata: {
          thoughtsTokenCount: 1024,
          candidatesTokenCount: 0,
        },
      }),
    });

    const response = await ctx.handler(makeRequest({ messages: [{ role: "user", content: TEST_QUESTION }] }));
    const body = await response.json();

    expect(response.status).toBe(502);
    expect(body.error).toBe(
      "The answer was cut off before it could be written. Try a shorter question.",
    );
    expect(ctx.deleteEq).toHaveBeenCalledTimes(1);
    const responseLog = ctx.entries.find(
      (entry) => entry.payload.event === "ai_mentor.gemini_response",
    );
    expect(responseLog?.payload).toMatchObject({
      finishReason: "MAX_TOKENS",
      blockReason: null,
      candidateCount: 1,
      textPartCount: 0,
      hasText: false,
      thoughtsTokenCount: 1024,
      candidatesTokenCount: 0,
    });
  });

  it("refunds empty STOP responses exactly once", async () => {
    const ctx = createHandler({
      geminiResponse: jsonResponse({
        candidates: [{ content: { parts: [{ text: "" }] }, finishReason: "STOP" }],
      }),
    });

    const response = await ctx.handler(makeRequest({ messages: [{ role: "user", content: TEST_QUESTION }] }));
    const body = await response.json();

    expect(response.status).toBe(502);
    expect(body.error).toBe("The mentor returned an empty answer. Try rephrasing.");
    expect(ctx.rpc).toHaveBeenCalledTimes(1);
    expect(ctx.deleteEq).toHaveBeenCalledTimes(1);
  });

  it("keeps provider error details in server logs only and refunds once", async () => {
    const providerError = {
      error: {
        code: 503,
        status: "UNAVAILABLE",
        message: `Upstream overloaded using key AIzaSyFAKE_SECRET_VALUE_123456 for request`,
      },
    };
    const ctx = createHandler({
      geminiResponse: jsonResponse(providerError, 503),
    });

    const response = await ctx.handler(makeRequest({ messages: [{ role: "user", content: TEST_QUESTION }] }));
    const body = await response.json();

    expect(response.status).toBe(502);
    expect(body).toEqual({
      error: "The mentor could not answer right now. Try again shortly.",
    });
    expect(JSON.stringify(body)).not.toContain("Upstream");
    expect(ctx.deleteEq).toHaveBeenCalledTimes(1);
    const errorLog = ctx.entries.find(
      (entry) => entry.payload.event === "ai_mentor.gemini_http_error",
    );
    expect(errorLog?.payload).toMatchObject({
      model: "gemini-2.5-flash",
      httpStatus: 503,
      providerStatus: "UNAVAILABLE",
      providerCode: 503,
    });
    expect(String(errorLog?.payload.providerMessage)).toContain("Upstream overloaded");
    expect(JSON.stringify(ctx.entries)).not.toContain("AIzaSyFAKE_SECRET");
    expect(JSON.stringify(ctx.entries)).not.toContain(TEST_QUESTION);
  });

  it("refunds once on network failure and logs the error without secrets", async () => {
    const ctx = createHandler({
      geminiResponse: new TypeError("fetch failed"),
    });

    const response = await ctx.handler(makeRequest({ messages: [{ role: "user", content: TEST_QUESTION }] }));
    const body = await response.json();

    expect(response.status).toBe(502);
    expect(body.error).toBe("The mentor could not reach the model. Try again.");
    expect(ctx.deleteEq).toHaveBeenCalledTimes(1);
    const errorLog = ctx.entries.find(
      (entry) => entry.payload.event === "ai_mentor.gemini_network_error",
    );
    expect(errorLog?.payload).toMatchObject({
      model: "gemini-2.5-flash",
      errorName: "TypeError",
      errorMessage: "fetch failed",
    });
    expect(JSON.stringify(ctx.entries)).not.toContain(TEST_API_KEY);
  });

  it("does not refund again when the usage delete reports an error", async () => {
    const ctx = createHandler({
      adminOptions: { deleteError: { code: "500", message: "delete failed" } },
      geminiResponse: jsonResponse({ promptFeedback: { blockReason: "SAFETY" } }),
    });

    const response = await ctx.handler(makeRequest({ messages: [{ role: "user", content: TEST_QUESTION }] }));

    expect(response.status).toBe(502);
    expect(ctx.deleteEq).toHaveBeenCalledTimes(1);
    const refundFailedLogs = ctx.entries.filter(
      (entry) => entry.payload.event === "ai_mentor.refund_failed",
    );
    expect(refundFailedLogs).toHaveLength(1);
  });

  it("allows both production origins and does not reflect an unknown origin", async () => {
    const ctx = createHandler();
    const preflight = (origin: string, handler = ctx.handler) =>
      handler(
        new Request("https://example.supabase.co/functions/v1/ai-mentor", {
          method: "OPTIONS",
          headers: { Origin: origin },
        }),
      );

    const canonical = await preflight("https://navoraedu.com");
    const www = await preflight("https://www.navoraedu.com");
    const unknown = await preflight("https://evil.example");

    expect(canonical.headers.get("Access-Control-Allow-Origin")).toBe("https://navoraedu.com");
    expect(www.headers.get("Access-Control-Allow-Origin")).toBe("https://www.navoraedu.com");
    expect(unknown.headers.get("Access-Control-Allow-Origin")).toBe("https://navoraedu.com");
    expect(unknown.headers.get("Access-Control-Allow-Origin")).not.toBe("https://evil.example");
    expect(ctx.fetchMock).not.toHaveBeenCalled();
    expect(ctx.rpc).not.toHaveBeenCalled();

    const legacyEnv = createHandler({ env: { ALLOWED_ORIGIN: "https://www.navoraedu.com" } });
    const legacyCanonical = await preflight("https://navoraedu.com", legacyEnv.handler);
    const legacyWww = await preflight("https://www.navoraedu.com", legacyEnv.handler);
    expect(legacyCanonical.headers.get("Access-Control-Allow-Origin")).toBe(
      "https://navoraedu.com",
    );
    expect(legacyWww.headers.get("Access-Control-Allow-Origin")).toBe(
      "https://www.navoraedu.com",
    );
  });
});
