import { isSupabaseConfigured, supabase } from "./supabase";
import type { ParentAssessmentResult, StreamAssessmentResult } from "../types";

export type ParentLinkStatus = "pending" | "linked" | "revoked";

export interface ParentStudentLinkRecord {
  id: string;
  studentUserId: string;
  parentUserId: string | null;
  inviteCode: string;
  consentGranted: boolean;
  status: ParentLinkStatus;
  expiresAt: string;
  claimedAt: string | null;
  revokedAt: string | null;
  createdAt: string;
}

export interface LinkedStudentClass12Payload {
  linkId: string;
  studentName: string;
  consentGranted: boolean;
  linkedAt: string | null;
  studentResult: StreamAssessmentResult | null;
}

export interface LinkedParentClass12Payload {
  linkId: string;
  parentName: string;
  consentGranted: boolean;
  linkedAt: string | null;
  parentResult: ParentAssessmentResult | null;
}

export interface ClaimInviteResult {
  linkId: string;
  status: ParentLinkStatus;
  consentGranted: boolean;
  claimedAt: string | null;
  studentName: string;
  alreadyLinkedToCaller: boolean;
}

export const PENDING_PARENT_INVITE_STORAGE_KEY = "navora.pendingParentInvite";

export function normalizeInviteCode(raw: string): string {
  return raw.toUpperCase().replace(/[^A-Z0-9]/g, "");
}

export function formatInviteCode(raw: string): string {
  const clean = normalizeInviteCode(raw);
  if (clean.length === 8) {
    return `${clean.slice(0, 4)}-${clean.slice(4)}`;
  }
  return clean;
}

export function isInviteExpired(expiresAt: string | null | undefined, nowMs = Date.now()): boolean {
  if (!expiresAt) return false;
  const parsed = Date.parse(expiresAt);
  if (Number.isNaN(parsed)) return false;
  return parsed <= nowMs;
}

export function validateInviteClaimAttempt(params: {
  code: string;
  callerUserId: string;
  callerRole: string;
  isGuest?: boolean;
  existingLink?: {
    studentUserId: string;
    parentUserId: string | null;
    status: ParentLinkStatus;
    expiresAt: string;
  } | null;
  nowMs?: number;
}): { ok: true; normalizedCode: string } | { ok: false; reason: string } {
  if (params.isGuest || !params.callerUserId || params.callerUserId === "guest") {
    return { ok: false, reason: "Please sign in with a Parent account to claim an invite code." };
  }
  if (params.callerRole !== "parent") {
    return {
      ok: false,
      reason: "Only Parent accounts can claim a student invite code. Switch your role to Parent or sign in as a Parent.",
    };
  }
  const normalizedCode = normalizeInviteCode(params.code);
  if (normalizedCode.length < 6) {
    return { ok: false, reason: "Enter the 8-character invite code shared by the student." };
  }
  const link = params.existingLink;
  if (link) {
    if (link.studentUserId === params.callerUserId) {
      return { ok: false, reason: "You cannot claim your own student invite code." };
    }
    if (link.status === "revoked") {
      return { ok: false, reason: "This invite code has been revoked by the student." };
    }
    if (link.status === "linked" || link.parentUserId !== null) {
      if (link.parentUserId === params.callerUserId) {
        return { ok: true, normalizedCode };
      }
      return { ok: false, reason: "This invite code has already been used." };
    }
    if (isInviteExpired(link.expiresAt, params.nowMs)) {
      return { ok: false, reason: "This invite code has expired. Ask the student to generate a new invite." };
    }
  }
  return { ok: true, normalizedCode };
}

export function effectiveLinkDisplayStatus(
  link: Pick<ParentStudentLinkRecord, "status" | "expiresAt">,
  nowMs = Date.now(),
): "Pending" | "Linked" | "Expired" | "Revoked" {
  if (link.status === "revoked") return "Revoked";
  if (link.status === "linked") return "Linked";
  if (isInviteExpired(link.expiresAt, nowMs)) return "Expired";
  return "Pending";
}

function friendlyDbError(err: unknown, fallback: string): string {
  const msg = err && typeof err === "object" && "message" in err ? String((err as { message: string }).message) : "";
  if (/PGRST202|Could not find the function|parent_student_links/i.test(msg)) {
    return "Cross-account parent linking requires applying database migrations 0010 and 0011 to Supabase first.";
  }
  return msg || fallback;
}

export async function fetchStudentParentLinks(studentUserId: string): Promise<{
  links: ParentStudentLinkRecord[];
  error?: string;
}> {
  if (!isSupabaseConfigured || !supabase || !studentUserId || studentUserId === "guest") {
    return { links: [] };
  }
  const { data, error } = await supabase
    .from("parent_student_links")
    .select("id, student_user_id, parent_user_id, invite_code, consent_granted, status, expires_at, claimed_at, revoked_at, created_at")
    .eq("student_user_id", studentUserId)
    .order("created_at", { ascending: false })
    .limit(10);

  if (error) {
    return { links: [], error: friendlyDbError(error, "Could not load parent links.") };
  }

  return {
    links: (data ?? []).map((row) => ({
      id: String(row.id),
      studentUserId: String(row.student_user_id),
      parentUserId: row.parent_user_id ? String(row.parent_user_id) : null,
      inviteCode: String(row.invite_code),
      consentGranted: Boolean(row.consent_granted),
      status: row.status as ParentLinkStatus,
      expiresAt: String(row.expires_at ?? ""),
      claimedAt: row.claimed_at ? String(row.claimed_at) : null,
      revokedAt: row.revoked_at ? String(row.revoked_at) : null,
      createdAt: String(row.created_at),
    })),
  };
}

export async function generateParentInvite(grantConsent = true): Promise<{
  ok: true;
  inviteCode: string;
  expiresAt: string;
  consentGranted: boolean;
} | { ok: false; error: string }> {
  if (!isSupabaseConfigured || !supabase) {
    return { ok: false, error: "Supabase is not configured in this environment." };
  }
  const { data, error } = await supabase.rpc("create_parent_invite", {
    p_grant_consent: grantConsent,
  });
  if (error || !data) {
    return { ok: false, error: friendlyDbError(error, "Could not generate invite code.") };
  }
  const row = data as Record<string, unknown>;
  return {
    ok: true,
    inviteCode: String(row.invite_code ?? ""),
    expiresAt: String(row.expires_at ?? ""),
    consentGranted: Boolean(row.consent_granted),
  };
}

export async function updateParentLinkConsent(
  linkId: string,
  consentGranted: boolean,
): Promise<{ ok: boolean; error?: string }> {
  if (!isSupabaseConfigured || !supabase) {
    return { ok: false, error: "Supabase is not configured." };
  }
  const { error } = await supabase.rpc("set_parent_link_consent", {
    p_link_id: linkId,
    p_consent: consentGranted,
  });
  if (error) {
    return { ok: false, error: friendlyDbError(error, "Could not update consent setting.") };
  }
  return { ok: true };
}

export async function revokeParentLink(linkId: string): Promise<{ ok: boolean; error?: string }> {
  if (!isSupabaseConfigured || !supabase) {
    return { ok: false, error: "Supabase is not configured." };
  }
  const { error } = await supabase.rpc("revoke_parent_link", {
    p_link_id: linkId,
  });
  if (error) {
    return { ok: false, error: friendlyDbError(error, "Could not revoke parent access.") };
  }
  return { ok: true };
}

export async function claimParentInviteCode(inviteCode: string): Promise<{
  ok: true;
  claim: ClaimInviteResult;
} | { ok: false; error: string }> {
  if (!isSupabaseConfigured || !supabase) {
    return { ok: false, error: "Supabase is not configured in this environment." };
  }
  const clean = normalizeInviteCode(inviteCode);
  if (clean.length < 6) {
    return { ok: false, error: "Please enter a valid 8-character invite code." };
  }
  const { data, error } = await supabase.rpc("claim_parent_invite", {
    p_invite_code: clean,
  });
  if (error || !data) {
    return { ok: false, error: friendlyDbError(error, "Could not claim invite code.") };
  }
  const row = data as Record<string, unknown>;
  return {
    ok: true,
    claim: {
      linkId: String(row.link_id ?? ""),
      status: (row.status as ParentLinkStatus) ?? "linked",
      consentGranted: Boolean(row.consent_granted),
      claimedAt: row.claimed_at ? String(row.claimed_at) : null,
      studentName: String(row.student_name ?? "Student"),
      alreadyLinkedToCaller: Boolean(row.already_linked_to_caller),
    },
  };
}

export async function fetchLinkedStudentClass12(): Promise<LinkedStudentClass12Payload | null> {
  if (!isSupabaseConfigured || !supabase) return null;
  const { data, error } = await supabase.rpc("get_linked_student_class12_alignment");
  if (error || !data || typeof data !== "object") return null;
  const row = data as Record<string, unknown>;
  const outcome = row.student_outcome as { kind?: string; result?: StreamAssessmentResult } | null;
  return {
    linkId: String(row.link_id ?? ""),
    studentName: String(row.student_name ?? "Student"),
    consentGranted: Boolean(row.consent_granted),
    linkedAt: row.linked_at ? String(row.linked_at) : null,
    studentResult: outcome?.kind === "stream" && outcome.result ? outcome.result : null,
  };
}

export async function fetchLinkedParentClass12(): Promise<LinkedParentClass12Payload | null> {
  if (!isSupabaseConfigured || !supabase) return null;
  const { data, error } = await supabase.rpc("get_linked_parent_class12_alignment");
  if (error || !data || typeof data !== "object") return null;
  const row = data as Record<string, unknown>;
  const outcome = row.parent_outcome as { kind?: string; result?: ParentAssessmentResult } | null;
  return {
    linkId: String(row.link_id ?? ""),
    parentName: String(row.parent_name ?? "Parent / Guardian"),
    consentGranted: Boolean(row.consent_granted),
    linkedAt: row.linked_at ? String(row.linked_at) : null,
    parentResult: outcome?.kind === "parent" && outcome.result ? outcome.result : null,
  };
}
