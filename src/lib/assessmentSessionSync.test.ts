import type { SupabaseClient } from "@supabase/supabase-js";
import { describe, expect, it, vi } from "vitest";
import migration0012Sql from "../../supabase/migrations/0012_harden_parent_links_rls.sql?raw";
import {
  clearRemoteSessionDraft,
  loadRemoteSessionDraft,
  resolveClass12DraftConflict,
  saveRemoteSessionDraft,
  type LocalClass12Draft,
  type RemoteSessionDraft,
} from "./assessmentSessionSync";

const VERSION = "class12-v4";

function makeRemote(overrides: Partial<RemoteSessionDraft> = {}): RemoteSessionDraft {
  return {
    stage: "twelfth",
    questionBankVersion: VERSION,
    streamId: "science_pcm",
    answers: { c12_core_01: "Yes — Core Mathematics", c12_core_02: "Board results declared — 85% or above" },
    activeIndex: 2,
    updatedAt: "2026-12-15T10:00:00.000Z",
    ...overrides,
  };
}

function makeLocal(overrides: Partial<LocalClass12Draft> = {}): LocalClass12Draft {
  return {
    step: "questions",
    stage: "twelfth",
    streamId: "commerce",
    answers: { c12_core_01: "No — Mathematics is not in my Class 12 subjects" },
    activeIndex: 1,
    updatedAt: "2026-12-15T09:00:00.000Z",
    ...overrides,
  };
}

describe("Class 12 cross-device session sync & conflict resolution", () => {
  it("local-only: keeps local draft and marks it ready to push when remote is empty", () => {
    const local = makeLocal();
    const res = resolveClass12DraftConflict({
      local,
      remoteLoad: { status: "ok", draft: null },
      expectedVersion: VERSION,
    });

    expect(res.action).toBe("keep_local");
    if (res.action === "keep_local") {
      expect(res.reason).toBe("no_remote_draft");
      expect(res.shouldPushLocalToRemote).toBe(true);
    }
  });

  it("remote-only: hydrates remote draft and offers stage-screen resume when user has not selected a stage", () => {
    const remote = makeRemote();
    const res = resolveClass12DraftConflict({
      local: null,
      remoteLoad: { status: "ok", draft: remote },
      expectedVersion: VERSION,
    });

    expect(res.action).toBe("use_remote");
    if (res.action === "use_remote") {
      expect(res.reason).toBe("remote_only");
      expect(res.shouldOfferResumeOnly).toBe(true);
      expect(res.draft.streamId).toBe("science_pcm");
    }
  });

  it("older-local / newer-remote: prefers newer remote draft and never overwrites it with older local state", () => {
    const olderLocal = makeLocal({ updatedAt: "2026-12-15T08:00:00.000Z" });
    const newerRemote = makeRemote({ updatedAt: "2026-12-15T12:00:00.000Z" });

    const res = resolveClass12DraftConflict({
      local: olderLocal,
      remoteLoad: { status: "ok", draft: newerRemote },
      expectedVersion: VERSION,
    });

    expect(res.action).toBe("use_remote");
    if (res.action === "use_remote") {
      expect(res.reason).toBe("remote_newer");
      expect(res.draft.answers.c12_core_02).toBe("Board results declared — 85% or above");
    }

    // Legacy local draft with missing updatedAt must also yield to timestamped remote draft
    const legacyUntimestampedLocal = makeLocal({ updatedAt: undefined });
    const resLegacy = resolveClass12DraftConflict({
      local: legacyUntimestampedLocal,
      remoteLoad: { status: "ok", draft: newerRemote },
      expectedVersion: VERSION,
    });
    expect(resLegacy.action).toBe("use_remote");
  });

  it("newer-local / older-remote: preserves newer local draft and marks it to push up to remote", () => {
    const newerLocal = makeLocal({ updatedAt: "2026-12-15T14:00:00.000Z" });
    const olderRemote = makeRemote({ updatedAt: "2026-12-15T09:00:00.000Z" });

    const res = resolveClass12DraftConflict({
      local: newerLocal,
      remoteLoad: { status: "ok", draft: olderRemote },
      expectedVersion: VERSION,
    });

    expect(res.action).toBe("keep_local");
    if (res.action === "keep_local") {
      expect(res.reason).toBe("local_newer_or_equal");
      expect(res.shouldPushLocalToRemote).toBe(true);
    }
  });

  it("network failure during load preserves local progress and blocks automatic remote overwrite", async () => {
    const failingClient = {
      from: () => ({
        select: () => ({
          eq: () => ({
            eq: () => ({
              maybeSingle: async () => {
                throw new Error("Network timeout");
              },
            }),
          }),
        }),
      }),
    } as unknown as SupabaseClient;

    const remoteLoad = await loadRemoteSessionDraft("user-1", "twelfth", failingClient);
    expect(remoteLoad.status).toBe("error");

    const local = makeLocal({ updatedAt: "2026-12-15T09:00:00.000Z" });
    const res = resolveClass12DraftConflict({
      local,
      remoteLoad,
      expectedVersion: VERSION,
    });

    expect(res.action).toBe("keep_local");
    if (res.action === "keep_local") {
      expect(res.reason).toBe("remote_network_error");
      expect(res.shouldPushLocalToRemote).toBe(false);
    }
  });

  it("saveRemoteSessionDraft & clearRemoteSessionDraft handle network failures safely and support Start Over", async () => {
    const deleteEqStage = vi.fn(async () => ({ error: null }));
    const deleteEqUser = vi.fn(() => ({ eq: deleteEqStage }));
    const deleteFn = vi.fn(() => ({ eq: deleteEqUser }));
    const upsertMaybeSingle = vi.fn(async () => ({
      data: { updated_at: "2026-12-15T15:00:00.000Z" },
      error: null,
    }));
    const upsertSelect = vi.fn(() => ({ maybeSingle: upsertMaybeSingle }));
    const upsertFn = vi.fn(() => ({ select: upsertSelect }));

    const okClient = {
      from: () => ({
        upsert: upsertFn,
        delete: deleteFn,
      }),
    } as unknown as SupabaseClient;

    const saveRes = await saveRemoteSessionDraft(
      "user-1",
      {
        stage: "twelfth",
        questionBankVersion: VERSION,
        streamId: "science_pcm",
        answers: { c12_core_01: "Yes — Core Mathematics" },
        activeIndex: 1,
      },
      okClient,
    );
    expect(saveRes.ok).toBe(true);
    expect(saveRes.updatedAt).toBe("2026-12-15T15:00:00.000Z");

    const clearRes = await clearRemoteSessionDraft("user-1", "twelfth", okClient);
    expect(clearRes.ok).toBe(true);
    expect(deleteEqUser).toHaveBeenCalledWith("user_id", "user-1");
    expect(deleteEqStage).toHaveBeenCalledWith("stage", "twelfth");

    const brokenClient = {
      from: () => {
        throw new Error("Offline");
      },
    } as unknown as SupabaseClient;

    const failSave = await saveRemoteSessionDraft(
      "user-1",
      {
        stage: "twelfth",
        questionBankVersion: VERSION,
        streamId: "science_pcm",
        answers: {},
        activeIndex: 0,
      },
      brokenClient,
    );
    expect(failSave.ok).toBe(false);

    const failClear = await clearRemoteSessionDraft("user-1", "twelfth", brokenClient);
    expect(failClear.ok).toBe(false);
  });

  it("Migration 0012 drops direct write policies, revokes write privileges, and preserves SELECT + RPC model", () => {
    const sql = migration0012Sql;
    expect(sql).toMatch(/drop policy if exists "parent links student insert" on public\.parent_student_links/i);
    expect(sql).toMatch(/drop policy if exists "parent links student update" on public\.parent_student_links/i);
    expect(sql).toMatch(/drop policy if exists "parent links student delete" on public\.parent_student_links/i);
    expect(sql).toMatch(/revoke insert, update, delete on table public\.parent_student_links from authenticated/i);
    expect(sql).toMatch(/revoke all on table public\.parent_student_links from public, anon/i);
    expect(sql).toMatch(/grant select on table public\.parent_student_links to authenticated/i);
    expect(sql).toMatch(/create policy "parent links student read"/i);
    expect(sql).toMatch(/create policy "parent links linked parent read"/i);
  });
});
