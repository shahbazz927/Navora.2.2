import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": Deno.env.get("ALLOWED_ORIGIN") ?? "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const MAX_MESSAGES = 12;
const MAX_CHARS = 4000;
const DAILY_LIMIT = Math.max(1, Number(Deno.env.get("AI_DAILY_FREE_LIMIT") ?? "10") || 10);

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

async function guestKey(req: Request): Promise<string | null> {
  const forwarded = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const ip = forwarded || req.headers.get("cf-connecting-ip");
  if (!ip) return null;
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(ip));
  return Array.from(new Uint8Array(digest))
    .slice(0, 12)
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

function systemPrompt(context: unknown): string {
  const safeContext = JSON.stringify(context ?? {}).slice(0, 2000);
  return [
    "You are NAVORA's career mentor for students and parents in India.",
    "Be concrete, calm, and brief. Keep answers under 180 words.",
    "Use the student context only when it is relevant.",
    "Never invent salaries, colleges, exams, scholarships, deadlines, eligibility rules, or URLs.",
    "If you are unsure, say so and point the user to the official source to verify.",
    "Never guarantee admission, a job, a salary, or a rank.",
    "Do not give medical, legal, or financial advice.",
    "Do not ask for passwords, keys, or personal identity numbers.",
    "When the user is vague, ask one short clarifying question.",
    `Student context: ${safeContext}`,
  ].join("\n");
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }
  if (req.method !== "POST") {
    return json({ error: "Method not allowed." }, 405);
  }

  const apiKey = Deno.env.get("GEMINI_API_KEY");
  if (!apiKey) {
    return json(
      { error: "The mentor is not configured. Add GEMINI_API_KEY to the Supabase function secrets." },
      503,
    );
  }

  let body: { messages?: unknown; context?: unknown };
  try {
    body = await req.json();
  } catch {
    return json({ error: "Invalid JSON body." }, 400);
  }

  const rawMessages = Array.isArray(body.messages) ? body.messages : [];
  const messages = rawMessages
    .filter(
      (entry): entry is { role?: unknown; content: string } =>
        Boolean(entry) && typeof entry === "object" && typeof (entry as { content?: unknown }).content === "string",
    )
    .map((entry) => ({
      role: entry.role === "assistant" ? "model" : "user",
      content: entry.content.trim().slice(0, MAX_CHARS),
    }))
    .filter((entry) => entry.content.length > 0)
    .slice(-MAX_MESSAGES);

  if (!messages.length) {
    return json({ error: "Send at least one question." }, 400);
  }

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  const admin =
    supabaseUrl && serviceKey
      ? createClient(supabaseUrl, serviceKey, { auth: { persistSession: false } })
      : null;

  let trackedUserId: string | null = null;
  let trackedGuestKey: string | null = null;

  if (admin) {
    const token = req.headers.get("Authorization")?.replace("Bearer ", "").trim();
    if (token) {
      const { data } = await admin.auth.getUser(token);
      trackedUserId = data.user?.id ?? null;
    }
    trackedGuestKey = trackedUserId ? null : await guestKey(req);

    if (trackedUserId || trackedGuestKey) {
      const since = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
      let query = admin
        .from("ai_usage")
        .select("id", { count: "exact", head: true })
        .gte("created_at", since);
      query = trackedUserId
        ? query.eq("user_id", trackedUserId)
        : query.eq("guest_key", trackedGuestKey);

      const { count } = await query;
      if ((count ?? 0) >= DAILY_LIMIT) {
        return json({ error: "Daily mentor limit reached. Try again tomorrow." }, 429);
      }
    }
  }

  const model = Deno.env.get("GEMINI_MODEL") ?? "gemini-2.0-flash";
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

  let response: Response;
  try {
    response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt(body.context) }] },
        contents: messages.map((message) => ({
          role: message.role,
          parts: [{ text: message.content }],
        })),
        generationConfig: { temperature: 0.4, maxOutputTokens: 600 },
      }),
    });
  } catch {
    return json({ error: "The mentor could not reach the model. Try again." }, 502);
  }

  if (!response.ok) {
    return json({ error: "The mentor could not answer right now. Try again shortly." }, 502);
  }

  const data = await response.json();
  const text = (data?.candidates?.[0]?.content?.parts ?? [])
    .map((part: { text?: string }) => part.text ?? "")
    .join("")
    .trim();

  if (!text) {
    return json({ error: "The mentor returned an empty answer. Try rephrasing." }, 502);
  }

  // Only deduct usage after Gemini returns a valid answer
  if (admin && (trackedUserId || trackedGuestKey)) {
    await admin.from("ai_usage").insert({ user_id: trackedUserId, guest_key: trackedGuestKey });
  }

  return json({ text });
});
