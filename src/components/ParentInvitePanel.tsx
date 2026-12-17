import { useCallback, useEffect, useState } from "react";
import { Check, Copy, Link2, Lock, ShieldCheck, ShieldOff, UserCheck } from "lucide-react";
import { AuthModal } from "./AuthModal";
import { Badge, Button, LinkButton } from "./ui";
import { useApp } from "../context/AppContext";
import {
  claimParentInviteCode,
  effectiveLinkDisplayStatus,
  fetchLinkedParentClass12,
  fetchLinkedStudentClass12,
  fetchStudentParentLinks,
  formatInviteCode,
  generateParentInvite,
  PENDING_PARENT_INVITE_STORAGE_KEY,
  revokeParentLink,
  updateParentLinkConsent,
  type ParentStudentLinkRecord,
} from "../lib/parentLinking";
import { formatDate } from "../lib/utils";
import type { ParentAssessmentResult, StreamAssessmentResult } from "../types";

export function StudentParentInviteCard({
  hasAlignmentAlready,
  onRemoteParentOutcome,
}: {
  hasAlignmentAlready: boolean;
  onRemoteParentOutcome: (parentResult: ParentAssessmentResult | null) => void;
}) {
  const { user } = useApp();
  const [links, setLinks] = useState<ParentStudentLinkRecord[]>([]);
  const [linkedParentName, setLinkedParentName] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [authOpen, setAuthOpen] = useState(false);

  const loadLinksAndParent = useCallback(async () => {
    if (user.isGuest || user.role === "parent") return;
    setLoading(true);
    setError(null);
    const [linksRes, remoteParent] = await Promise.all([
      fetchStudentParentLinks(user.id),
      fetchLinkedParentClass12(),
    ]);
    if (linksRes.error) {
      setError(linksRes.error);
    }
    setLinks(linksRes.links);
    if (remoteParent?.parentResult && remoteParent.consentGranted) {
      setLinkedParentName(remoteParent.parentName);
      onRemoteParentOutcome(remoteParent.parentResult);
    } else {
      setLinkedParentName(remoteParent?.parentName ?? null);
      onRemoteParentOutcome(null);
    }
    setLoading(false);
  }, [user.id, user.isGuest, user.role, onRemoteParentOutcome]);

  useEffect(() => {
    void loadLinksAndParent();
  }, [loadLinksAndParent]);

  async function handleGenerateInvite() {
    setCreating(true);
    setError(null);
    const res = await generateParentInvite(true);
    setCreating(false);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    await loadLinksAndParent();
  }

  async function handleToggleConsent(link: ParentStudentLinkRecord) {
    setBusyId(link.id);
    setError(null);
    const res = await updateParentLinkConsent(link.id, !link.consentGranted);
    setBusyId(null);
    if (!res.ok) {
      setError(res.error ?? "Could not update consent.");
      return;
    }
    await loadLinksAndParent();
  }

  async function handleRevoke(link: ParentStudentLinkRecord) {
    setBusyId(link.id);
    setError(null);
    const res = await revokeParentLink(link.id);
    setBusyId(null);
    if (!res.ok) {
      setError(res.error ?? "Could not revoke access.");
      return;
    }
    await loadLinksAndParent();
  }

  async function copyShareText(code: string, kind: "code" | "link") {
    const shareUrl = `${window.location.origin}/assessment?flow=parent_class12&invite=${encodeURIComponent(code)}`;
    try {
      await navigator.clipboard.writeText(kind === "code" ? formatInviteCode(code) : shareUrl);
      setCopiedCode(`${code}:${kind}`);
      window.setTimeout(() => setCopiedCode(null), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  }

  const activePending = links.find((l) => effectiveLinkDisplayStatus(l) === "Pending");
  const activeLinked = links.find((l) => l.status === "linked");

  return (
    <section className="mt-10 rounded-2xl border border-[#DCE6F5] bg-[#F8FAFE] p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-2xl">
          <p className="eyebrow text-[#52627C]">Optional Parent Alignment &amp; Consent</p>
          <h3 className="mt-1 text-base sm:text-lg font-semibold text-[#0B1729]">
            {hasAlignmentAlready
              ? "Manage Parent Access & Invite Links"
              : "Compare your Class 12 plan with a parent or guardian"}
          </h3>
          <p className="mt-1 text-sm leading-6 text-ink-soft">
            Your parent can complete a separate 2-minute questionnaire — either on this device or on their own NAVORA parent account via a 7-day single-use invite code. Parent responses never modify your student fit scores, and you can pause consent or revoke access anytime.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {!user.isGuest && user.role !== "parent" ? (
            <Button
              variant="secondary"
              size="sm"
              disabled={creating}
              onClick={() => void handleGenerateInvite()}
            >
              <Link2 className="h-4 w-4" />
              {creating
                ? "Creating invite…"
                : activePending
                  ? "Regenerate Parent Invite"
                  : "Generate Parent Invite Code"}
            </Button>
          ) : user.isGuest ? (
            <Button variant="secondary" size="sm" onClick={() => setAuthOpen(true)}>
              <Lock className="h-4 w-4" /> Sign in to Invite Parent
            </Button>
          ) : null}
          <LinkButton to="/assessment?flow=parent_class12" variant="ghost" size="sm">
            Same-Device Parent Check
          </LinkButton>
        </div>
      </div>

      {error ? (
        <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs leading-5 text-amber-900">
          {error}
        </p>
      ) : null}

      {!user.isGuest && user.role === "parent" ? (
        <p className="mt-4 rounded-xl border border-[#DCE6F5] bg-paper px-3.5 py-2.5 text-xs leading-5 text-[#52627C]">
          You are currently signed in with a Parent role. Switch to a Student account in{" "}
          <LinkButton to="/dashboard?tab=settings" variant="ghost" size="sm" className="px-1.5 py-0.5 text-xs">
            Dashboard Settings
          </LinkButton>{" "}
          if you want to generate a student invite code.
        </p>
      ) : null}

      {activePending ? (
        <div className="mt-4 rounded-xl border border-[#BFD5F5] bg-paper p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-wide text-[#52627C]">
                  Active Invite Code
                </span>
                <Badge tone="accent">Single-use · Expires {formatDate(activePending.expiresAt)}</Badge>
              </div>
              <p className="mt-1 font-mono text-xl font-semibold tracking-wider text-[#0B1729]">
                {formatInviteCode(activePending.inviteCode)}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => void copyShareText(activePending.inviteCode, "code")}
              >
                {copiedCode === `${activePending.inviteCode}:code` ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-positive" /> Code Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" /> Copy Code
                  </>
                )}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => void copyShareText(activePending.inviteCode, "link")}
              >
                {copiedCode === `${activePending.inviteCode}:link` ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-positive" /> Invite Link Copied
                  </>
                ) : (
                  <>
                    <Link2 className="h-3.5 w-3.5" /> Copy Invite Link
                  </>
                )}
              </Button>
            </div>
          </div>
          <p className="mt-2 text-xs text-ink-mute">
            Sharing consent on claim: {activePending.consentGranted ? "Enabled (Parent can view Class 12 alignment summary)" : "Paused"}
          </p>
        </div>
      ) : null}

      {activeLinked ? (
        <div className="mt-4 rounded-xl border border-[#BBF7D0] bg-[#ECFDF5]/60 p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <UserCheck className="h-4 w-4 text-positive" />
                <span className="text-sm font-semibold text-[#0B1729]">
                  Connected Parent{linkedParentName ? `: ${linkedParentName}` : ""}
                </span>
                <Badge tone={activeLinked.consentGranted ? "positive" : "caution"}>
                  {activeLinked.consentGranted ? "Consent Active" : "Sharing Paused"}
                </Badge>
              </div>
              <p className="mt-1 text-xs text-[#334663]">
                Linked {activeLinked.claimedAt ? formatDate(activeLinked.claimedAt) : formatDate(activeLinked.createdAt)} via code {formatInviteCode(activeLinked.inviteCode)}.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button
                variant="secondary"
                size="sm"
                disabled={busyId === activeLinked.id}
                onClick={() => void handleToggleConsent(activeLinked)}
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                {activeLinked.consentGranted ? "Pause Parent View" : "Allow Parent View"}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                disabled={busyId === activeLinked.id}
                onClick={() => void handleRevoke(activeLinked)}
                className="text-red-700 hover:bg-red-50 hover:text-red-800"
              >
                <ShieldOff className="h-3.5 w-3.5" /> Revoke Access
              </Button>
            </div>
          </div>
        </div>
      ) : null}

      {!loading && links.filter((l) => l.status === "revoked" || effectiveLinkDisplayStatus(l) === "Expired").length > 0 ? (
        <p className="mt-3 text-[11px] text-ink-mute">
          Previous invites ({links.filter((l) => l.status === "revoked" || effectiveLinkDisplayStatus(l) === "Expired").length}) are expired/revoked and cannot be reused.
        </p>
      ) : null}

      <AuthModal
        isOpen={authOpen}
        onClose={() => setAuthOpen(false)}
        initialMode="signin"
        defaultRole="student"
      />
    </section>
  );
}

export function ParentClaimInviteCard({
  hasLocalStudentOutcome,
  onRemoteStudentOutcome,
}: {
  hasLocalStudentOutcome: boolean;
  onRemoteStudentOutcome: (studentResult: StreamAssessmentResult | null, studentName?: string) => void;
}) {
  const { user, updateProfile } = useApp();
  const [code, setCode] = useState<string>(() => {
    try {
      return sessionStorage.getItem(PENDING_PARENT_INVITE_STORAGE_KEY) ?? "";
    } catch {
      return "";
    }
  });
  const [linkedInfo, setLinkedInfo] = useState<{
    studentName: string;
    hasClass12Result: boolean;
    consentGranted: boolean;
  } | null>(null);
  const [claiming, setClaiming] = useState(false);
  const [switchingRole, setSwitchingRole] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [authOpen, setAuthOpen] = useState(false);

  const loadLinkedStudent = useCallback(async () => {
    if (user.isGuest || user.role !== "parent") return;
    const remote = await fetchLinkedStudentClass12();
    if (remote) {
      setLinkedInfo({
        studentName: remote.studentName,
        hasClass12Result: Boolean(remote.studentResult),
        consentGranted: remote.consentGranted,
      });
      onRemoteStudentOutcome(remote.studentResult, remote.studentName);
    } else {
      setLinkedInfo(null);
      onRemoteStudentOutcome(null);
    }
  }, [user.isGuest, user.role, onRemoteStudentOutcome]);

  useEffect(() => {
    void loadLinkedStudent();
  }, [loadLinkedStudent]);

  async function handleClaim(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);

    if (user.isGuest) {
      setAuthOpen(true);
      return;
    }
    if (user.role !== "parent") {
      setError("Only Parent accounts can claim a student invite code. Use the button below to switch your role to Parent, or sign in with a Parent account.");
      return;
    }

    setClaiming(true);
    const res = await claimParentInviteCode(code);
    setClaiming(false);
    if (!res.ok) {
      setError(res.error);
      return;
    }

    try {
      sessionStorage.removeItem(PENDING_PARENT_INVITE_STORAGE_KEY);
    } catch {
      // ignore
    }
    setSuccessMsg(
      res.claim.consentGranted
        ? `Linked with ${res.claim.studentName}. Fetching Class 12 alignment summary…`
        : `Linked with ${res.claim.studentName}. Ask the student to enable sharing consent in their Class 12 results to view comparison.`,
    );
    await loadLinkedStudent();
  }

  async function handleSwitchToParentRole() {
    setSwitchingRole(true);
    setError(null);
    const res = await updateProfile({ role: "parent" });
    setSwitchingRole(false);
    if (!res.ok) {
      setError(res.error ?? "Could not switch role to Parent.");
      return;
    }
    await loadLinkedStudent();
  }

  return (
    <section className="mt-10 rounded-2xl border border-[#DCE6F5] bg-[#F8FAFE] p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-2xl">
          <p className="eyebrow text-[#52627C]">Cross-Account Student–Parent Linking</p>
          <h3 className="mt-1 text-base sm:text-lg font-semibold text-[#0B1729]">
            {linkedInfo
              ? `Connected to ${linkedInfo.studentName}'s Class 12 Account`
              : "Connect with Your Child's Class 12 Invite Code"}
          </h3>
          <p className="mt-1 text-sm leading-6 text-ink-soft">
            {linkedInfo
              ? linkedInfo.hasClass12Result
                ? "Live consent-gated Family Alignment is active. Student scores and interests stay completely independent."
                : "Account link is active. Once the student completes their Class 12 assessment (with sharing consent enabled), the alignment report will appear here automatically."
              : "Enter the 8-character invite code from your child's Class 12 Results page to compare expectations across separate accounts—or run the student assessment on this device."}
          </p>
        </div>
        {!hasLocalStudentOutcome && !linkedInfo ? (
          <LinkButton to="/assessment?flow=student_class12" variant="ghost" size="sm">
            Student Check (This Device)
          </LinkButton>
        ) : null}
      </div>

      {!linkedInfo ? (
        <form onSubmit={(e) => void handleClaim(e)} className="mt-4 flex flex-wrap items-center gap-2.5">
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value.toUpperCase())}
            placeholder="Enter invite code (e.g. K7M4-P9Q2)"
            maxLength={14}
            aria-label="Student invite code"
            className="field max-w-xs font-mono uppercase tracking-wider"
          />
          {user.isGuest ? (
            <Button type="button" size="sm" onClick={() => setAuthOpen(true)}>
              Sign in as Parent &amp; Connect
            </Button>
          ) : (
            <Button type="submit" size="sm" disabled={claiming || code.trim().length < 6}>
              {claiming ? "Linking…" : "Claim Invite Code"}
            </Button>
          )}
        </form>
      ) : null}

      {!user.isGuest && user.role !== "parent" ? (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900">
          <span>
            Signed in as a <strong>Student</strong> account. Linking requires a <strong>Parent</strong> role.
          </span>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            disabled={switchingRole}
            onClick={() => void handleSwitchToParentRole()}
          >
            {switchingRole ? "Updating…" : "Switch Account Role to Parent"}
          </Button>
        </div>
      ) : null}

      {error ? (
        <p className="mt-3 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700" role="alert">
          {error}
        </p>
      ) : null}

      {successMsg ? (
        <p className="mt-3 rounded-xl border border-[#BBF7D0] bg-[#ECFDF5] px-3.5 py-2.5 text-xs font-medium text-[#15803D]" role="status">
          {successMsg}
        </p>
      ) : null}

      <AuthModal
        isOpen={authOpen}
        onClose={() => setAuthOpen(false)}
        initialMode="signup"
        defaultRole="parent"
        onAuthenticated={() => {
          setAuthOpen(false);
          void loadLinkedStudent();
        }}
      />
    </section>
  );
}
