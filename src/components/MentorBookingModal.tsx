import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { AlertCircle, ArrowRight, Calendar, CheckCircle2, Clock, MessageSquare, Video, X } from "lucide-react";
import { useApp } from "../context/AppContext";
import { CONTACT_EMAIL } from "../lib/contact";
import { modalBackdropVariants, modalPanelVariants } from "../lib/motion";
import { InteractiveButtonCard } from "./InteractiveCard";

interface MentorBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

function isValidContact(value: string): boolean {
  const clean = value.trim();
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean);
  const digits = clean.replace(/\D/g, "");
  const isPhone = digits.length >= 7 && digits.length <= 15;
  return isEmail || isPhone;
}

export function MentorBookingModal({ isOpen, onClose }: MentorBookingModalProps) {
  const { user, latest, persistenceMode, addMentorRequest } = useApp();
  const [name, setName] = useState(user.isGuest ? "" : user.name);
  const [email, setEmail] = useState(user.email || "");
  const [stage, setStage] = useState(latest?.result.profile.stageLabel ?? "Class 12");
  const [topic, setTopic] = useState("Course & Career Direction");
  const [selectedSlot, setSelectedSlot] = useState("Tomorrow • 5:00 PM");
  const [agreed, setAgreed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [bookingResult, setBookingResult] = useState<{ persistedToDb: boolean } | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setName(user.isGuest ? "" : user.name);
    setEmail(user.email || "");
    setStage(latest?.result.profile.stageLabel ?? "Class 12");
    setAgreed(false);
    setErrorMsg(null);
    setBookingResult(null);
  }, [isOpen, user.isGuest, user.name, user.email, latest?.result.profile.stageLabel]);

  const slots = [
    "Tomorrow • 4:30 PM",
    "Tomorrow • 5:00 PM",
    "Tomorrow • 6:15 PM",
    "Day After • 11:00 AM",
    "Day After • 4:00 PM",
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setErrorMsg("Please enter your full name.");
      return;
    }
    if (!isValidContact(email)) {
      setErrorMsg("Enter a valid email address or 7–15 digit WhatsApp number.");
      return;
    }
    if (!agreed) {
      setErrorMsg("Please confirm the age and privacy policy agreement before submitting.");
      return;
    }

    setErrorMsg(null);
    setSubmitting(true);
    const res = await addMentorRequest({
      type: "call",
      name: name.trim(),
      contact: email.trim(),
      stage,
      topic,
      slot: selectedSlot,
      mentorName: "NAVORA Career Counsellor",
      status: "Requested",
    });
    setSubmitting(false);

    if (!res.ok) {
      setErrorMsg(res.error ?? "Unable to record your request right now.");
      return;
    }
    setBookingResult({ persistedToDb: res.persistedToDb });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          variants={modalBackdropVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Request Free 1-on-1 Mentor Call"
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
            className="relative w-full max-w-lg rounded-3xl bg-white shadow-2xl border border-[#E3E9F2] overflow-hidden z-10"
          >
            <div className="relative bg-gradient-to-b from-[#EEF5FD] to-white p-6 pb-4 border-b border-[#E3E9F2]/60">
              <button
                type="button"
                onClick={onClose}
                className="absolute right-5 top-5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/80 border border-[#E3E9F2] text-[#52627C] transition-[transform,background-color,color] duration-150 hover:text-[#0B1729] hover:bg-white active:scale-95"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1E5BB8] px-2.5 py-0.5 text-xs font-semibold text-white">
              <Video className="h-3 w-3" />
              15-Min Free Call
            </span>
            <span className="text-xs font-medium text-[#52627C]">Human Mentor Guidance</span>
          </div>

          <h3 className="mt-3 text-[21px] sm:text-[24px] font-semibold leading-[1.28] tracking-[-0.015em] text-[#0B1729]">
            Request Your Free 1-on-1 Mentor Call
          </h3>
          <p className="mt-1 text-[13px] sm:text-[14px] leading-[1.45] text-[#52627C]">
            Speak directly with a dedicated career advisor to resolve questions and map your next steps.
          </p>
        </div>

        <div className="p-6">
          {!bookingResult ? (
            <form onSubmit={(e) => void handleSubmit(e)} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#52627C] mb-1.5">
                  Your Full Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Priya Sharma"
                  className="field"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#52627C] mb-1.5">
                  Email or WhatsApp Number
                </label>
                <input
                  type="text"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com or 10-digit mobile"
                  className="field"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#52627C] mb-1.5">
                    Your Stage
                  </label>
                  <select
                    value={stage}
                    onChange={(e) => setStage(e.target.value)}
                    className="field"
                  >
                    <option value="Class 10">Class 10 (Stream guidance)</option>
                    <option value="Class 12">Class 12 (Degrees &amp; exams)</option>
                    <option value="Graduation">Graduation (Jobs &amp; masters)</option>
                    <option value="Parent">Parent of Student</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#52627C] mb-1.5">
                    Discussion Focus
                  </label>
                  <select
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="field"
                  >
                    <option value="Course & Career Direction">Course &amp; Careers</option>
                    <option value="College & Entrance Selection">Exams &amp; Colleges</option>
                    <option value="Skill & Roadmap Advice">Skill Building</option>
                    <option value="General Guidance">General Doubts</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#52627C] mb-1.5">
                  Preferred 15-Minute Slot
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {slots.map((slot) => (
                    <InteractiveButtonCard
                      key={slot}
                      type="button"
                      size="compact"
                      onClick={() => setSelectedSlot(slot)}
                      className={`px-2.5 py-2 text-xs font-medium rounded-xl border text-center transition-[border-color,background-color,color,box-shadow] duration-200 ${
                        selectedSlot === slot
                          ? "border-[#1E5BB8] bg-[#EEF5FD] text-[#1E5BB8] font-semibold shadow-2xs"
                          : "border-[#E3E9F2] text-[#2A3A55] hover:border-[#CBD5E1] hover:shadow-2xs"
                      }`}
                    >
                      {slot}
                    </InteractiveButtonCard>
                  ))}
                </div>
              </div>

              {errorMsg && (
                <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2.5 text-xs text-red-700">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <label className="flex items-start gap-2 text-xs text-[#334663]">
                <input
                  type="checkbox"
                  checked={agreed}
                  required
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="mt-0.5"
                />
                <span>
                  I am 18 or older, or my parent or guardian agrees to my using NAVORA. I have read
                  the{" "}
                  <Link to="/privacy" onClick={onClose} className="underline">
                    privacy policy
                  </Link>
                  .
                </span>
              </label>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={submitting || !agreed}
                  className="w-full rounded-full bg-[#0B1729] py-3 text-[15px] font-semibold tracking-[-0.007em] text-white shadow-md hover:bg-[#1a2d4b] active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  <span>{submitting ? "Submitting request…" : "Submit Call Request"}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <p className="mt-2 text-center text-xs text-[#52627C]">
                  Zero cost • Free 15-minute consultation request with no commitment
                </p>
              </div>
            </form>
          ) : (
            <div className="py-6 text-center space-y-4">
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#1B7A4B]/10 text-[#1B7A4B]">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h4 className="text-xl font-bold text-[#0B1729]">
                Call Request Recorded
              </h4>
              <p className="text-sm text-[#52627C] max-w-sm mx-auto">
                Thank you, <strong className="text-[#0B1729]">{name}</strong>. Your preferred slot{" "}
                <span className="font-semibold text-[#1E5BB8]">{selectedSlot}</span> has been recorded.{" "}
                {bookingResult.persistedToDb
                  ? "It is saved to your NAVORA account while our team confirms your session."
                  : persistenceMode === "supabase"
                    ? `Sign in to save this request to your cloud profile, or email ${CONTACT_EMAIL} with your preferred slot.`
                    : `Automated calendar/email dispatch is not connected in local mode — please also email ${CONTACT_EMAIL} to confirm your live call.`}
              </p>

              <div className="rounded-2xl border border-[#E3E9F2] bg-[#F8FAFC] p-4 text-left space-y-2 text-xs text-[#52627C]">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-[#1E5BB8]" />
                  <span>Duration: <strong>15 Minutes (Free)</strong></span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-[#1E5BB8]" />
                  <span>Topic: <strong>{topic} ({stage})</strong></span>
                </div>
              </div>

              <div className="pt-3 flex flex-col sm:flex-row gap-2">
                <Link
                  to="/mentor"
                  onClick={onClose}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#0B1729] py-2.5 text-xs font-semibold text-white hover:bg-[#1a2d4b] transition-colors"
                >
                  <MessageSquare className="h-3.5 w-3.5" />
                  <span>View Mentor Requests</span>
                </Link>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full border border-[#E3E9F2] px-5 py-2.5 text-xs font-semibold text-[#0B1729] hover:bg-[#F5F7FA] transition-colors"
                >
                  Done
                </button>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
      )}
    </AnimatePresence>
  );
}
