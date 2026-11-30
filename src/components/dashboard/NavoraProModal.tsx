import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Info, Sparkles, X } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { modalBackdropVariants, modalPanelVariants } from "../../lib/motion";
import { isSupabaseConfigured, supabase } from "../../lib/supabase";

interface NavoraProModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function NavoraProModal({ isOpen, onClose }: NavoraProModalProps) {
  const { user } = useApp();
  const [email, setEmail] = useState(user.email || "");
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setEmail(user.email || "");
    setSubmitted(false);
    setErrorMsg(null);
  }, [isOpen, user.email]);

  async function handleRequestAccess(e: React.FormEvent) {
    e.preventDefault();
    const cleanEmail = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    setErrorMsg(null);
    setSaving(true);
    try {
      if (!isSupabaseConfigured || !supabase) {
        setErrorMsg("The waitlist isn't available right now. Please try again later.");
        return;
      }
      if (user.isGuest) {
        setErrorMsg("Please sign in first so we can reach you when Pro opens.");
        return;
      }
      const { error } = await supabase.from("pro_interest").upsert({
        user_id: user.id,
        email: cleanEmail,
        plan: "navora_pro_waitlist",
      });
      if (error) {
        setErrorMsg(error.message || "Could not record your waitlist interest.");
        return;
      }
      setSubmitted(true);
    } finally {
      setSaving(false);
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          variants={modalBackdropVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Upgrade to NAVORA Pro"
        >
          <div
            className="fixed inset-0 bg-[#0B1729]/45 backdrop-blur-xs"
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            variants={modalPanelVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="relative z-10 w-full max-w-md overflow-hidden rounded-3xl border border-[#DCE6F5] bg-white shadow-2xl"
          >
            <div className="border-b border-[#E8EFF8] bg-gradient-to-b from-[#EAF2FE] to-white p-6">
              <button
                type="button"
                onClick={onClose}
                aria-label="Close Pro modal"
                className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-[#DCE6F5] bg-white text-[#52627C] transition-[transform,background-color,color] duration-150 hover:bg-[#F5F7FA] hover:text-[#0B1729] active:scale-95"
              >
                <X className="h-4 w-4" />
              </button>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0B1729] px-3 py-1 text-[11px] font-semibold text-white">
            <Sparkles className="h-3 w-3" /> NAVORA Pro
          </span>
          <h2 className="mt-3 text-[21px] sm:text-[24px] font-semibold leading-[1.28] tracking-[-0.015em] text-[#0B1729]">Deeper Human Mentorship &amp; Planning</h2>
          <p className="mt-1 text-xs leading-5 text-[#52627C]">
            NAVORA Pro billing checkout is not yet live in this environment. You can inspect upcoming Pro benefits and register early interest without any payment charge.
          </p>
        </div>

        <div className="space-y-4 p-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#52627C]">
            Planned, not final
          </p>
          <ul className="space-y-2.5 text-xs text-[#1E2F4D]">
            {[
              "Extended 45-minute 1-on-1 human mentor sessions & parent follow-up calls",
              "Detailed term-by-term portfolio & resume review checklists",
              "Unlimited saved multi-stage career comparison reports",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1466E8]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="flex items-start gap-2 rounded-xl border border-[#E2ECF9] bg-[#F6FAFF] p-3 text-xs text-[#3B4F6B]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#1466E8]" />
            <span>
              Your existing assessment, personalized roadmap, priority skill gaps, and first 15-minute mentor call remain completely free.
            </span>
          </div>

          {!submitted ? (
            <form onSubmit={handleRequestAccess} className="space-y-3 pt-1">
              <label className="block">
                <span className="mb-1 block text-xs font-semibold text-[#334663]">
                  Notify me when NAVORA Pro opens
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5 text-sm text-[#0B1729] focus:border-[#1466E8] focus:outline-none"
                />
              </label>
              {errorMsg && (
                <p className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
                  {errorMsg}
                </p>
              )}
              <button
                type="submit"
                disabled={saving}
                className="w-full rounded-full bg-[#0B1729] py-2.5 text-[15px] font-semibold tracking-[-0.007em] text-white hover:bg-[#172C49] disabled:opacity-60"
              >
                {saving ? "Recording interest…" : "Join NAVORA Pro Waitlist (No Charge)"}
              </button>
            </form>
          ) : (
            <div className="rounded-xl border border-[#BBF7D0] bg-[#ECFDF5] p-3.5 text-xs font-medium text-[#15803D]">
              Interest recorded for {email}. No subscription or payment has been charged.
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
      )}
    </AnimatePresence>
  );
}
