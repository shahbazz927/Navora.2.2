import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AlertCircle, ArrowRight, CheckCircle2, KeyRound, Lock } from "lucide-react";
import { Button, LinkButton } from "../components/ui";
import { useApp } from "../context/AppContext";
import { isSupabaseConfigured, supabase, SUPABASE_SETUP_MESSAGE } from "../lib/supabase";

type RecoveryStatus = "checking" | "ready" | "invalid" | "unconfigured";

function readUrlRecoveryError(): string | null {
  if (typeof window === "undefined") return null;
  const search = new URLSearchParams(window.location.search);
  const hash = new URLSearchParams(window.location.hash.replace(/^#/, ""));
  const raw =
    search.get("error_description") ||
    hash.get("error_description") ||
    search.get("error") ||
    hash.get("error");
  return raw ? raw.replace(/\+/g, " ").trim() : null;
}

function clearRecoveryTokensFromUrl(): void {
  if (typeof window === "undefined") return;
  window.history.replaceState(null, "", window.location.pathname);
}

export default function ResetPassword() {
  const navigate = useNavigate();
  const { signOut } = useApp();
  const [status, setStatus] = useState<RecoveryStatus>(
    isSupabaseConfigured ? "checking" : "unconfigured",
  );
  const [linkError, setLinkError] = useState<string | null>(null);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setStatus("unconfigured");
      return;
    }
    const sb = supabase;

    const urlError = readUrlRecoveryError();
    if (urlError) {
      setLinkError(urlError);
      setStatus("invalid");
      clearRecoveryTokensFromUrl();
      return;
    }

    let active = true;
    const markReady = () => {
      if (!active) return;
      setStatus("ready");
      clearRecoveryTokensFromUrl();
    };

    void sb.auth.getSession().then(({ data }) => {
      if (data.session) markReady();
    });

    // The recovery link establishes a short-lived session and fires PASSWORD_RECOVERY.
    const { data: subscription } = sb.auth.onAuthStateChange((event, session) => {
      if (!session) return;
      if (
        event === "PASSWORD_RECOVERY" ||
        event === "SIGNED_IN" ||
        event === "INITIAL_SESSION" ||
        event === "TOKEN_REFRESHED"
      ) {
        markReady();
      }
    });

    const timeout = window.setTimeout(() => {
      if (!active) return;
      setStatus((current) => (current === "checking" ? "invalid" : current));
    }, 2500);

    return () => {
      active = false;
      subscription.subscription.unsubscribe();
      window.clearTimeout(timeout);
    };
  }, []);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);

    if (!supabase) {
      setError(SUPABASE_SETUP_MESSAGE);
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match. Please re-enter.");
      return;
    }

    setSubmitting(true);
    const { error: updateError } = await supabase.auth.updateUser({ password });
    setSubmitting(false);

    if (updateError) {
      setError(
        updateError.message ||
          "We couldn't update your password. The reset link may have expired — please request a new one.",
      );
      return;
    }

    setPassword("");
    setConfirmPassword("");
    setSuccess(true);
    clearRecoveryTokensFromUrl();
  }

  async function handleLoginAgain() {
    await signOut();
    navigate("/dashboard");
  }

  return (
    <section className="container-content py-12 sm:py-16">
      <div className="mx-auto w-full max-w-md overflow-hidden rounded-3xl border border-[#DCE6F5] bg-white shadow-[0_18px_48px_-16px_rgba(11,23,41,0.12)]">
        <div className="border-b border-[#E8EFF8] bg-gradient-to-b from-[#EEF5FD] to-white px-6 py-5">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#1466E8] text-white shadow-sm">
            <KeyRound className="h-5 w-5" aria-hidden="true" />
          </div>
          <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1466E8]">
            NAVORA Account
          </p>
          <h1 className="mt-1 text-[24px] font-semibold leading-[1.28] tracking-[-0.015em] text-[#0B1729] sm:text-[27px]">
            {success ? "Password updated" : "Set a new password"}
          </h1>
          <p className="mt-1 text-[13px] leading-[1.45] text-[#52627C] sm:text-[14px]">
            {success
              ? "Your password has been changed successfully. You can continue to your dashboard or log in again."
              : "Choose a new password for your NAVORA account, then confirm it below."}
          </p>
        </div>

        <div className="p-6">
          {status === "unconfigured" && (
            <div className="space-y-5">
              <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-5 text-amber-900">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
                <span>{SUPABASE_SETUP_MESSAGE}</span>
              </div>
              <LinkButton to="/" variant="secondary" className="w-full">
                Return home
              </LinkButton>
            </div>
          )}

          {status === "checking" && (
            <div className="flex flex-col items-center gap-3 py-6 text-center" role="status">
              <span className="h-6 w-6 animate-spin rounded-full border-2 border-[#1466E8] border-t-transparent" />
              <p className="text-sm font-medium text-[#52627C]">Verifying your reset link…</p>
            </div>
          )}

          {status === "invalid" && (
            <div className="space-y-5">
              <div className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3 text-xs leading-5 text-red-700">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  {linkError
                    ? `This password reset link is invalid or has expired (${linkError}). Please request a new one.`
                    : "This password reset link is invalid or has expired. Please request a new link from the log in screen."}
                </span>
              </div>
              <LinkButton to="/dashboard" className="w-full">
                Request a new link
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </LinkButton>
              <p className="text-center text-xs text-[#52627C]">
                Or{" "}
                <Link to="/" className="font-semibold text-[#1466E8] hover:underline">
                  return to the homepage
                </Link>
                .
              </p>
            </div>
          )}

          {status === "ready" && success && (
            <div className="space-y-5">
              <div className="flex items-start gap-2.5 rounded-xl border border-[#BBF7D0] bg-[#ECFDF5] p-3 text-xs leading-5 text-[#15803D]" role="status">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Your password was updated. Keep it somewhere safe.</span>
              </div>
              <LinkButton to="/dashboard" className="w-full">
                Go to Dashboard
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </LinkButton>
              <button
                type="button"
                onClick={handleLoginAgain}
                className="w-full text-center text-xs font-semibold text-[#1466E8] hover:underline"
              >
                Back to Log In
              </button>
            </div>
          )}

          {status === "ready" && !success && (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="reset-password" className="mb-1.5 block text-xs font-semibold text-[#334663]">
                  New Password
                </label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-[#8092AB]" aria-hidden="true" />
                  <input
                    id="reset-password"
                    type="password"
                    required
                    minLength={6}
                    autoComplete="new-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimum 6 characters"
                    className="w-full rounded-xl border border-[#CBD5E1] py-2.5 pl-9 pr-3 text-sm text-[#0B1729] focus:border-[#1466E8] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="reset-password-confirm" className="mb-1.5 block text-xs font-semibold text-[#334663]">
                  Confirm New Password
                </label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-[#8092AB]" aria-hidden="true" />
                  <input
                    id="reset-password-confirm"
                    type="password"
                    required
                    minLength={6}
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter your new password"
                    className="w-full rounded-xl border border-[#CBD5E1] py-2.5 pl-9 pr-3 text-sm text-[#0B1729] focus:border-[#1466E8] focus:outline-none"
                  />
                </div>
              </div>

              {error && (
                <p className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700" role="alert">
                  {error}
                </p>
              )}

              <Button type="submit" loading={submitting} className="w-full">
                {submitting ? "Updating password…" : "Update Password"}
              </Button>

              <div className="text-center">
                <Link to="/dashboard" className="text-xs font-semibold text-[#1466E8] hover:underline">
                  Back to Log In
                </Link>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
