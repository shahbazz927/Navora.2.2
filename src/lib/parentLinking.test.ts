import { describe, expect, it } from "vitest";
import {
  effectiveLinkDisplayStatus,
  formatInviteCode,
  isInviteExpired,
  normalizeInviteCode,
  validateInviteClaimAttempt,
} from "./parentLinking";

describe("Cross-Account Parent Invite Workflow Validation & Security Guards", () => {
  it("normalizes and formats invite codes cleanly", () => {
    expect(normalizeInviteCode(" k7m4-p9q2 ")).toBe("K7M4P9Q2");
    expect(formatInviteCode("k7m4p9q2")).toBe("K7M4-P9Q2");
  });

  it("detects expired vs active invite timestamps", () => {
    const now = Date.parse("2026-12-15T12:00:00Z");
    expect(isInviteExpired("2026-12-15T11:59:59Z", now)).toBe(true);
    expect(isInviteExpired("2026-12-22T12:00:00Z", now)).toBe(false);
  });

  it("blocks guest callers, non-parent roles, self-claiming, revoked codes, reused codes, and expired invites", () => {
    const now = Date.parse("2026-12-15T12:00:00Z");
    const future = "2026-12-22T12:00:00Z";
    const past = "2026-12-14T12:00:00Z";

    expect(
      validateInviteClaimAttempt({
        code: "K7M4P9Q2",
        callerUserId: "guest",
        callerRole: "parent",
        isGuest: true,
        nowMs: now,
      }).ok,
    ).toBe(false);

    expect(
      validateInviteClaimAttempt({
        code: "K7M4P9Q2",
        callerUserId: "parent-1",
        callerRole: "student",
        nowMs: now,
      }),
    ).toEqual({
      ok: false,
      reason: "Only Parent accounts can claim a student invite code. Switch your role to Parent or sign in as a Parent.",
    });

    // Self-claim blocked
    expect(
      validateInviteClaimAttempt({
        code: "K7M4P9Q2",
        callerUserId: "user-1",
        callerRole: "parent",
        existingLink: {
          studentUserId: "user-1",
          parentUserId: null,
          status: "pending",
          expiresAt: future,
        },
        nowMs: now,
      }).ok,
    ).toBe(false);

    // Revoked blocked
    expect(
      validateInviteClaimAttempt({
        code: "K7M4P9Q2",
        callerUserId: "parent-1",
        callerRole: "parent",
        existingLink: {
          studentUserId: "student-1",
          parentUserId: null,
          status: "revoked",
          expiresAt: future,
        },
        nowMs: now,
      }).ok,
    ).toBe(false);

    // Reuse by another parent blocked
    expect(
      validateInviteClaimAttempt({
        code: "K7M4P9Q2",
        callerUserId: "parent-2",
        callerRole: "parent",
        existingLink: {
          studentUserId: "student-1",
          parentUserId: "parent-1",
          status: "linked",
          expiresAt: future,
        },
        nowMs: now,
      }).ok,
    ).toBe(false);

    // Expired blocked
    expect(
      validateInviteClaimAttempt({
        code: "K7M4P9Q2",
        callerUserId: "parent-1",
        callerRole: "parent",
        existingLink: {
          studentUserId: "student-1",
          parentUserId: null,
          status: "pending",
          expiresAt: past,
        },
        nowMs: now,
      }).ok,
    ).toBe(false);

    // Valid unclaimed unexpired invite succeeds
    expect(
      validateInviteClaimAttempt({
        code: "k7m4-p9q2",
        callerUserId: "parent-1",
        callerRole: "parent",
        existingLink: {
          studentUserId: "student-1",
          parentUserId: null,
          status: "pending",
          expiresAt: future,
        },
        nowMs: now,
      }),
    ).toEqual({ ok: true, normalizedCode: "K7M4P9Q2" });
  });

  it("derives effective display status across pending, linked, expired, and revoked", () => {
    const now = Date.parse("2026-12-15T12:00:00Z");
    expect(effectiveLinkDisplayStatus({ status: "pending", expiresAt: "2026-12-20T00:00:00Z" }, now)).toBe("Pending");
    expect(effectiveLinkDisplayStatus({ status: "pending", expiresAt: "2026-12-10T00:00:00Z" }, now)).toBe("Expired");
    expect(effectiveLinkDisplayStatus({ status: "linked", expiresAt: "2026-12-10T00:00:00Z" }, now)).toBe("Linked");
    expect(effectiveLinkDisplayStatus({ status: "revoked", expiresAt: "2026-12-20T00:00:00Z" }, now)).toBe("Revoked");
  });
});
