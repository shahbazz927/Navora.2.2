import type { SupabaseClient } from "@supabase/supabase-js";
import { isSupabaseConfigured, supabase } from "./supabase";
import type { AnswerValue, StageId } from "../types";

export interface RemoteSessionDraft {
  stage: StageId;
  questionBankVersion: string;
  streamId: string;
  answers: Record<string, AnswerValue>;
  activeIndex: number;
  updatedAt: string;
}

export interface LocalClass12Draft {
  step: "stage" | "context" | "questions";
  stage: StageId | null;
  streamId: string;
  answers: Record<string, AnswerValue>;
  activeIndex: number;
  updatedAt?: string;
}

export type RemoteDraftLoadResult =
  | { status: "ok"; draft: RemoteSessionDraft | null }
  | { status: "error"; draft: null; error: string }
  | { status: "unavailable"; draft: null };

export type RemoteMutationResult = {
  ok: boolean;
  updatedAt?: string;
  error?: string;
};

export type Class12DraftResolution =
  | {
      action: "use_remote";
      draft: RemoteSessionDraft;
      shouldOfferResumeOnly: boolean;
      reason: "remote_only" | "remote_newer";
    }
  | {
      action: "keep_local";
      reason:
        | "remote_network_error"
        | "no_remote_draft"
        | "version_mismatch"
        | "empty_remote"
        | "local_newer_or_equal";
      shouldPushLocalToRemote: boolean;
    };

export function parseDraftTimestampMs(iso?: string | null): number {
  if (!iso || typeof iso !== "string") return 0;
  const parsed = Date.parse(iso);
  return Number.isNaN(parsed) ? 0 : parsed;
}

export function hasDraftContent(
  draft: { streamId?: string; answers?: Record<string, AnswerValue> } | null | undefined,
): boolean {
  if (!draft) return false;
  if (typeof draft.streamId === "string" && draft.streamId.trim().length > 0) {
    return true;
  }
  return Object.keys(draft.answers ?? {}).length > 0;
}

export function resolveClass12DraftConflict(params: {
  local: LocalClass12Draft | null;
  remoteLoad: RemoteDraftLoadResult;
  expectedVersion: string;
}): Class12DraftResolution {
  const { local, remoteLoad, expectedVersion } = params;
  const hasLocalClass12Content = Boolean(
    local && local.stage === "twelfth" && hasDraftContent(local),
  );

  if (remoteLoad.status === "error" || remoteLoad.status === "unavailable") {
    return {
      action: "keep_local",
      reason: "remote_network_error",
      shouldPushLocalToRemote: false,
    };
  }

  const remote = remoteLoad.draft;
  if (!remote) {
    return {
      action: "keep_local",
      reason: "no_remote_draft",
      shouldPushLocalToRemote: hasLocalClass12Content,
    };
  }

  if (remote.questionBankVersion !== expectedVersion) {
    return {
      action: "keep_local",
      reason: "version_mismatch",
      shouldPushLocalToRemote: hasLocalClass12Content,
    };
  }

  if (!hasDraftContent(remote)) {
    return {
      action: "keep_local",
      reason: "empty_remote",
      shouldPushLocalToRemote: hasLocalClass12Content,
    };
  }

  if (!hasLocalClass12Content || !local || local.stage !== "twelfth") {
    return {
      action: "use_remote",
      draft: remote,
      shouldOfferResumeOnly: !local?.stage || local.step === "stage",
      reason: "remote_only",
    };
  }

  const remoteMs = parseDraftTimestampMs(remote.updatedAt);
  const localMs = parseDraftTimestampMs(local.updatedAt);

  if (remoteMs > localMs) {
    return {
      action: "use_remote",
      draft: remote,
      shouldOfferResumeOnly: local.step === "stage",
      reason: "remote_newer",
    };
  }

  return {
    action: "keep_local",
    reason: "local_newer_or_equal",
    shouldPushLocalToRemote: localMs > remoteMs,
  };
}

/**
 * Cross-device draft sync for signed-in users via public.assessment_sessions.
 * Never throws or destroys localStorage progress on offline/network errors.
 */
export async function saveRemoteSessionDraft(
  userId: string,
  draft: {
    stage: StageId;
    questionBankVersion: string;
    streamId: string;
    answers: Record<string, AnswerValue>;
    activeIndex: number;
  },
  client: SupabaseClient | null = supabase,
): Promise<RemoteMutationResult> {
  if (!client || (!isSupabaseConfigured && client === supabase) || !userId || userId === "guest") {
    return { ok: false, error: "Supabase session unavailable." };
  }
  try {
    const { data, error } = await client
      .from("assessment_sessions")
      .upsert(
        {
          user_id: userId,
          stage: draft.stage,
          question_bank_version: draft.questionBankVersion,
          stream_id: draft.streamId,
          answers: draft.answers,
          active_index: draft.activeIndex,
        },
        { onConflict: "user_id,stage" },
      )
      .select("updated_at")
      .maybeSingle();

    if (error) {
      return { ok: false, error: error.message || "Could not save remote draft." };
    }
    return {
      ok: true,
      updatedAt: data?.updated_at ? String(data.updated_at) : undefined,
    };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Network error while saving remote draft.",
    };
  }
}

export async function loadRemoteSessionDraft(
  userId: string,
  stage: StageId,
  client: SupabaseClient | null = supabase,
): Promise<RemoteDraftLoadResult> {
  if (!client || (!isSupabaseConfigured && client === supabase) || !userId || userId === "guest") {
    return { status: "unavailable", draft: null };
  }
  try {
    const { data, error } = await client
      .from("assessment_sessions")
      .select("stage, question_bank_version, stream_id, answers, active_index, updated_at")
      .eq("user_id", userId)
      .eq("stage", stage)
      .maybeSingle();

    if (error) {
      return { status: "error", draft: null, error: error.message || "Could not load remote draft." };
    }
    if (!data) {
      return { status: "ok", draft: null };
    }
    return {
      status: "ok",
      draft: {
        stage: data.stage as StageId,
        questionBankVersion: String(data.question_bank_version ?? ""),
        streamId: String(data.stream_id ?? ""),
        answers: (data.answers ?? {}) as Record<string, AnswerValue>,
        activeIndex: typeof data.active_index === "number" ? data.active_index : 0,
        updatedAt: String(data.updated_at ?? ""),
      },
    };
  } catch (err) {
    return {
      status: "error",
      draft: null,
      error: err instanceof Error ? err.message : "Network error while loading remote draft.",
    };
  }
}

export async function clearRemoteSessionDraft(
  userId: string,
  stage: StageId,
  client: SupabaseClient | null = supabase,
): Promise<RemoteMutationResult> {
  if (!client || (!isSupabaseConfigured && client === supabase) || !userId || userId === "guest") {
    return { ok: false, error: "Supabase session unavailable." };
  }
  try {
    const { error } = await client
      .from("assessment_sessions")
      .delete()
      .eq("user_id", userId)
      .eq("stage", stage);

    if (error) {
      return { ok: false, error: error.message || "Could not clear remote draft." };
    }
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Network error while clearing remote draft.",
    };
  }
}
