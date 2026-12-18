import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { AlertCircle, CheckCircle2, Eye, EyeOff, Lock, Mail, Phone, ShieldCheck, User, X } from "lucide-react";
import { useApp } from "../context/AppContext";
import { validateSignUpFields } from "../lib/assessmentSync";
import { modalBackdropVariants, modalPanelVariants } from "../lib/motion";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: "signin" | "signup";
  defaultRole?: "student" | "parent";
  onAuthenticated?: () => void;
  contextMessage?: string | null;
}

export function AuthModal({
  isOpen,
  onClose,
  initialMode = "signup",
  defaultRole = "student",
  onAuthenticated,
  contextMessage,
}: AuthModalProps) {
  const { signIn, signUp, requestPasswordReset, persistenceMode, authMessage } = useApp();
  const [mode, setMode] = useState<"signin" | "signup">(initialMode);
  const [name, setName] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [role, setRole] = useState<"student" | "parent">(defaultRole);
  const [agreed, setAgreed] = useState(false);
  const [forgotPasswordMode, setForgotPasswordMode] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setMode(initialMode);
      setRole(defaultRole);
      setAgreed(false);
      setForgotPasswordMode(false);
      setShowPassword(false);
      setShowConfirmPassword(false);
      setError(null);
      setInfoMessage(null);
    }
  }, [isOpen, initialMode, defaultRole]);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.focus();

    const focusables = () => {
      const panel = panelRef.current;
      if (!panel) return [] as HTMLElement[];
      return Array.from(
        panel.querySelectorAll<HTMLElement>(
          'button:not([disabled]), input:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((node) => node.offsetParent !== null);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab") return;
      const nodes = focusables();
      if (!nodes.length) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, onClose]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setInfoMessage(null);

    if (mode === "signup") {
      const check = validateSignUpFields({
        name,
        countryCode,
        mobile,
        email,
        password,
        confirmPassword,
      });
      if (!check.ok) {
        setError(check.error);
        return;
      }
      if (!agreed) {
        setError("Please confirm the age and privacy policy agreement to create an account.");
        return;
      }
    } else if (!email.trim() || !password) {
      setError("Please enter both your email address and password.");
      return;
    }

    setSubmitting(true);
    const res =
      mode === "signin"
        ? await signIn(email, password)
        : await signUp({
            name,
            countryCode,
            mobile,
            email,
            password,
            confirmPassword,
            role,
            consentAt: new Date().toISOString(),
            consentVersion: "2026-11-30",
          });
    setSubmitting(false);

    if (!res.ok) {
      setError(res.error ?? "Authentication failed.");
      return;
    }

    if (res.requiresEmailConfirmation) {
      setInfoMessage(
        res.message ??
          "Confirmation email sent. Please confirm your email link before accessing your private Dashboard.",
      );
      return;
    }

    if (onAuthenticated) {
      onAuthenticated();
    } else {
      onClose();
    }
  }

  async function handleResetPassword(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setInfoMessage(null);
    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }
    setSubmitting(true);
    const res = await requestPasswordReset(email);
    setSubmitting(false);
    if (!res.ok) {
      setError(res.error ?? "Could not send password recovery email.");
      return;
    }
    setInfoMessage(
      res.message ?? "Password reset link sent. Check your email inbox.",
    );
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          variants={modalBackdropVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-4"
          role="dialog"
          aria-modal="true"
          aria-label={mode === "signin" ? "Welcome Back" : "Welcome to NAVORA"}
        >
          <div
            className="fixed inset-0 bg-[#0B1729]/45 backdrop-blur-xs"
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.div
            ref={panelRef}
            tabIndex={-1}
            variants={modalPanelVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="relative z-10 my-auto max-h-[90vh] w-full max-w-md overflow-y-auto overflow-x-hidden rounded-3xl border border-[#DCE6F5] bg-white shadow-2xl outline-none"
          >
            <div className="border-b border-[#E8EFF8] bg-gradient-to-b from-[#EEF5FD] to-white px-5 py-4 sm:px-6 sm:py-5">
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-[#DCE6F5] bg-white text-[#52627C] transition-[transform,background-color,color] duration-150 hover:bg-[#F5F7FA] hover:text-[#0B1729] active:scale-95"
              >
                <X className="h-4 w-4" />
              </button>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1466E8]">
            NAVORA Account
          </p>
          <h2 className="mt-1 text-[21px] sm:text-[24px] font-semibold leading-[1.28] tracking-[-0.015em] text-[#0B1729]">
            {forgotPasswordMode
              ? "Reset Password"
              : mode === "signin"
                ? "Welcome Back"
                : "Welcome to NAVORA"}
          </h2>
          <p className="mt-1 text-[13px] sm:text-[14px] leading-[1.45] text-[#52627C]">
            {forgotPasswordMode
              ? "Enter your account email to receive a Supabase password recovery link."
              : contextMessage
                ? contextMessage
                : mode === "signin"
                  ? "Log in with your email and password to open your career dashboard."
                  : "Create your account to save your career results and continue your journey."}
          </p>
        </div>

        <div className="p-5 sm:p-6">
          {persistenceMode === "local" && !import.meta.env.PROD && (
            <div className="mb-3 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-5 text-amber-900">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
              <span>
                {authMessage ??
                  "Supabase credentials are not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env.local to enable registration and login."}
              </span>
            </div>
          )}

          {!forgotPasswordMode && (
            <div className="mb-3 grid grid-cols-2 gap-1 rounded-xl bg-[#F3F6FB] p-1 text-xs font-semibold">
              <button
                type="button"
                onClick={() => {
                  setMode("signup");
                  setError(null);
                  setInfoMessage(null);
                }}
                className={`rounded-lg py-2 transition ${
                  mode === "signup" ? "bg-white text-[#0B1729] shadow-xs" : "text-[#52627C]"
                }`}
              >
                Create Account
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode("signin");
                  setError(null);
                  setInfoMessage(null);
                }}
                className={`rounded-lg py-2 transition ${
                  mode === "signin" ? "bg-white text-[#0B1729] shadow-xs" : "text-[#52627C]"
                }`}
              >
                Log In
              </button>
            </div>
          )}

          {forgotPasswordMode ? (
            <form onSubmit={handleResetPassword} className="space-y-3">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#334663]">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[#8092AB]" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-[#CBD5E1] py-2 pl-9 pr-3 text-sm text-[#0B1729] focus:border-[#1466E8] focus:outline-none"
                  />
                </div>
              </div>

              {error && (
                <p className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700" role="alert">
                  {error}
                </p>
              )}

              {infoMessage && (
                <div className="flex items-start gap-2 rounded-xl border border-[#BBF7D0] bg-[#ECFDF5] p-3 text-xs leading-5 text-[#15803D]" role="status">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{infoMessage}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-full bg-[#1466E8] py-2.5 text-[15px] font-semibold tracking-[-0.007em] text-white transition hover:bg-[#1054C4] disabled:opacity-60"
              >
                {submitting ? "Sending recovery link…" : "Send Recovery Link"}
              </button>

              <div className="text-center">
                <button
                  type="button"
                  onClick={() => {
                    setForgotPasswordMode(false);
                    setError(null);
                    setInfoMessage(null);
                  }}
                  className="text-xs font-semibold text-[#1466E8] hover:underline"
                >
                  Back to Log In
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-2.5">
              {mode === "signup" && (
                <>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#334663]">
                        Full Name
                      </label>
                      <div className="relative">
                        <User className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[#8092AB]" />
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Full name"
                          className="w-full rounded-xl border border-[#CBD5E1] py-2 pl-9 pr-3 text-sm text-[#0B1729] focus:border-[#1466E8] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#334663]">
                        Mobile Number
                      </label>
                      <div className="flex gap-1.5">
                        <input
                          type="text"
                          inputMode="numeric"
                          value={countryCode}
                          onChange={(e) => setCountryCode(e.target.value)}
                          aria-label="Country code"
                          className="w-16 shrink-0 rounded-xl border border-[#CBD5E1] bg-[#F8FAFE] px-1 py-2 text-center text-sm font-semibold text-[#0B1729] focus:border-[#1466E8] focus:outline-none"
                        />
                        <div className="relative min-w-0 flex-1">
                          <Phone className="pointer-events-none absolute left-2.5 top-2.5 h-4 w-4 text-[#8092AB]" />
                          <input
                            type="tel"
                            inputMode="numeric"
                            autoComplete="tel"
                            required
                            value={mobile}
                            onChange={(e) => setMobile(e.target.value.replace(/\D/g, "").slice(0, 15))}
                            placeholder="98765 43210"
                            className="w-full rounded-xl border border-[#CBD5E1] py-2 pl-8 pr-2 text-sm text-[#0B1729] focus:border-[#1466E8] focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#334663]">
                      I am joining as
                    </label>
                    <div className="grid grid-cols-2 gap-2 text-xs font-medium">
                      {(["student", "parent"] as const).map((r) => (
                        <button
                          key={r}
                          type="button"
                          onClick={() => setRole(r)}
                          className={`rounded-xl border py-2 capitalize transition ${
                            role === r
                              ? "border-[#1466E8] bg-[#EEF5FD] font-semibold text-[#1466E8]"
                              : "border-[#E2E8F0] text-[#52627C]"
                          }`}
                        >
                          {r}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#334663]">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[#8092AB]" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-[#CBD5E1] py-2 pl-9 pr-3 text-sm text-[#0B1729] focus:border-[#1466E8] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#334663]">
                  Password
                </label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[#8092AB]" />
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    minLength={6}
                    autoComplete={mode === "signin" ? "current-password" : "new-password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimum 6 characters"
                    className="w-full rounded-xl border border-[#CBD5E1] py-2 pl-9 pr-10 text-sm text-[#0B1729] focus:border-[#1466E8] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    aria-pressed={showPassword}
                    className="absolute right-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg text-[#8092AB] transition-colors hover:bg-[#F3F6FB] hover:text-[#0B1729]"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {mode === "signup" && (
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#334663]">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <Lock className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[#8092AB]" />
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      required
                      minLength={6}
                      autoComplete="new-password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Re-enter your password"
                      className="w-full rounded-xl border border-[#CBD5E1] py-2 pl-9 pr-10 text-sm text-[#0B1729] focus:border-[#1466E8] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword((prev) => !prev)}
                      aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                      aria-pressed={showConfirmPassword}
                      className="absolute right-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg text-[#8092AB] transition-colors hover:bg-[#F3F6FB] hover:text-[#0B1729]"
                    >
                      {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>
              )}

              {error && (
                <p className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700" role="alert">
                  {error}
                </p>
              )}

              {infoMessage && (
                <div className="flex items-start gap-2 rounded-xl border border-[#BFDBFE] bg-[#EEF5FD] p-3 text-xs leading-5 text-[#1E3A8A]" role="status">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#1466E8]" />
                  <div>
                    <p className="font-semibold text-[#0B1729]">Email confirmation required</p>
                    <p className="mt-0.5">{infoMessage}</p>
                  </div>
                </div>
              )}

              {mode === "signin" && (
                <div className="flex items-center justify-between pt-0.5 text-xs">
                  <button
                    type="button"
                    onClick={() => {
                      setForgotPasswordMode(true);
                      setError(null);
                      setInfoMessage(null);
                    }}
                    className="font-semibold text-[#1466E8] hover:underline"
                  >
                    Forgot Password?
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMode("signup");
                      setError(null);
                      setInfoMessage(null);
                    }}
                    className="font-medium text-[#52627C] hover:text-[#0B1729]"
                  >
                    Create Account
                  </button>
                </div>
              )}

              {mode === "signup" && (
                <label className="flex items-start gap-2 pt-0.5 text-xs text-[#334663]">
                  <input
                    type="checkbox"
                    checked={agreed}
                    required
                    onChange={(e) => setAgreed(e.target.checked)}
                    className="mt-0.5"
                  />
                  <span>
                    I am 18 or older, or my parent or guardian agrees to my using NAVORA. I have
                    read the{" "}
                    <Link to="/privacy" onClick={onClose} className="underline">
                      privacy policy
                    </Link>
                    .
                  </span>
                </label>
              )}

              <button
                type="submit"
                disabled={submitting || (mode === "signup" && !agreed)}
                className="mt-1 w-full rounded-full bg-[#1466E8] py-2.5 text-[15px] font-semibold tracking-[-0.007em] text-white transition hover:bg-[#1054C4] disabled:opacity-60"
              >
                {submitting
                  ? "Please wait…"
                  : mode === "signin"
                    ? "Log In"
                    : "Create Account"}
              </button>

              {mode === "signup" && (
                <p className="pt-1 text-center text-xs text-[#52627C]">
                  Already have an account?{" "}
                  <button
                    type="button"
                    onClick={() => {
                      setMode("signin");
                      setError(null);
                      setInfoMessage(null);
                    }}
                    className="font-semibold text-[#1466E8] hover:underline"
                  >
                    Log in.
                  </button>
                </p>
              )}
            </form>
          )}
          <p className="mt-3 text-center text-[11px] leading-4 text-[#8092AB]">
            No spam. Your progress and saved choices stay private.
          </p>
        </div>
      </motion.div>
    </motion.div>
      )}
    </AnimatePresence>
  );
}
