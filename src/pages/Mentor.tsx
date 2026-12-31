import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { AlertCircle, Calendar, CheckCircle2, Clock, MessageSquare, UserCheck, Video } from "lucide-react";
import { AppleStaggerGroup, AppleStaggerItem } from "../components/AppleTextReveal";
import { MentorBookingModal } from "../components/MentorBookingModal";
import { MentorRequestsSkeleton } from "../components/Skeletons";
import { Badge, Button, LinkButton } from "../components/ui";
import { InteractiveCard } from "../components/InteractiveCard";
import { useApp } from "../context/AppContext";
import { trackEvent } from "../lib/analytics";
import { HUMAN_MENTORS } from "../data/mentors";
import { APPLE_EASE, DURATIONS } from "../lib/motion";
import { formatDate } from "../lib/utils";

function isValidContact(value: string): boolean {
  const clean = value.trim();
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean);
  const digits = clean.replace(/\D/g, "");
  return isEmail || (digits.length >= 7 && digits.length <= 15);
}

export default function Mentor() {
  const { user, authLoading, latest, mentorRequests, addMentorRequest, requireAuth } = useApp();
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingMounted, setBookingMounted] = useState(false);

  const [name, setName] = useState(user.isGuest ? "" : user.name);
  const [contact, setContact] = useState(user.email || "");
  const [topic, setTopic] = useState("Discuss my Assessment Results");
  const [preferredMentor, setPreferredMentor] = useState(HUMAN_MENTORS[0].name);
  const [question, setQuestion] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedInfo, setSubmittedInfo] = useState<{ persistedToDb: boolean } | null>(null);

  useEffect(() => {
    setName(user.isGuest ? "" : user.name);
    setContact(user.email || "");
  }, [user.id, user.isGuest, user.name, user.email]);

  const handleSubmitQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !question.trim()) return;
    if (!isValidContact(contact)) {
      setErrorMsg("Please enter a valid email address or 7–15 digit WhatsApp number.");
      return;
    }
    if (!agreed) {
      setErrorMsg("Please confirm the age and privacy policy agreement before submitting.");
      return;
    }

    setErrorMsg(null);
    setSubmitting(true);
    try {
      const res = await addMentorRequest({
        type: "question",
        name: name.trim(),
        contact: contact.trim(),
        stage: latest?.result.profile.stageLabel ?? "General Guidance",
        topic,
        question: question.trim(),
        mentorName: preferredMentor,
        status: "Submitted",
      });

      if (!res.ok) {
        setErrorMsg(res.error ?? "Unable to record your question right now.");
        return;
      }
      if (!res.persistedToDb) {
        setErrorMsg("Your question was not saved. Please try again.");
        return;
      }

      setQuestion("");
      setSubmittedInfo({ persistedToDb: true });
      trackEvent("mentor_question_submitted", { persistedToDb: true });
    } catch (error) {
      setErrorMsg(error instanceof Error ? error.message : String(error));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container-content py-10 sm:py-14">
      <div className="mx-auto max-w-4xl">
        <header className="border-b border-line pb-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF5FD] px-3 py-1 text-xs font-semibold text-[#1466E8]">
              <UserCheck className="h-3.5 w-3.5" />
              Real Human Career Mentors
            </span>
            {latest && (
              <Badge tone="accent">
                Linked context: {latest.result.profile.stageLabel}
              </Badge>
            )}
          </div>
          <h1 className="mt-2 text-[34px] sm:text-[42px] lg:text-[48px] font-semibold leading-[1.14] tracking-[-0.025em] text-[#0B1729]">
            Speak directly with a NAVORA Career Mentor
          </h1>
          <p className="mt-3 max-w-2xl text-[16px] sm:text-[17px] font-normal leading-[1.6] text-ink-soft">
            Get clear, honest advice from real human career counsellors — not an automated chatbot.
            Book a free 15-minute 1-on-1 video call or submit a detailed question for a personal review.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button
              onClick={() => {
                setBookingMounted(true);
                setBookingOpen(true);
              }}
            >
              <Video className="h-4 w-4" /> Book Free 15-Min Mentor Call
            </Button>
            <LinkButton
              to="/dashboard"
              variant="secondary"
              onClick={(event) => {
                if (
                  !requireAuth({
                    initialMode: "signin",
                    message: "Log in to open your Career Dashboard and track your matches.",
                    action: { type: "navigate", to: "/dashboard" },
                  })
                ) {
                  event.preventDefault();
                }
              }}
            >
              Back to Career Dashboard
            </LinkButton>
          </div>
        </header>

        <section className="mt-10">
          <h2 className="text-[21px] sm:text-[24px] font-semibold leading-[1.28] tracking-[-0.02em] text-[#0B1729]">
            Human Guidance Team
          </h2>
          <AppleStaggerGroup className="mt-4 grid gap-4 md:grid-cols-2">
            {HUMAN_MENTORS.map((m) => (
              <AppleStaggerItem key={m.name} className="flex">
                <InteractiveCard
                  as="article"
                  size="default"
                  className="card-interactive flex w-full flex-col justify-between p-5"
                >
                  <div>
                    <p className="text-[17px] font-semibold tracking-[-0.01em] text-[#0B1729]">{m.name}</p>
                    <p className="mt-0.5 text-xs font-medium text-[#1466E8]">{m.role}</p>
                    <p className="mt-2 text-xs text-ink-mute">{m.credentials}</p>
                    <p className="mt-3 text-xs leading-5 text-ink-soft">
                      <strong className="font-medium text-[#0B1729]">Focus:</strong> {m.focus}
                    </p>
                  </div>
                  <div className="mt-4 border-t border-line pt-3 text-[11px] text-ink-mute">
                    <p>{m.format}</p>
                    <p className="mt-0.5">Languages: {m.languages}</p>
                  </div>
                </InteractiveCard>
              </AppleStaggerItem>
            ))}
          </AppleStaggerGroup>
        </section>

        <section className="mt-10 grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <form onSubmit={handleSubmitQuestion} className="card-surface space-y-4 p-6">
            <div className="flex items-center gap-2">
              <MessageSquare className="h-4 w-4 text-[#1466E8]" />
              <h2 className="text-[20px] sm:text-[22px] font-semibold leading-[1.28] tracking-[-0.02em] text-[#0B1729]">
                Submit a Question for Human Mentor Review
              </h2>
            </div>
            <p className="text-xs leading-5 text-ink-mute">
              A human mentor reviews your question alongside your latest assessment profile and responds to your email or WhatsApp.
            </p>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-ink-soft">Your Name</label>
                <input
                  type="text"
                  required
                  className="field"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter full name"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-ink-soft">Email or WhatsApp</label>
                <input
                  type="text"
                  required
                  className="field"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="you@example.com or phone"
                />
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-ink-soft">Advisor / Track</label>
                <select
                  className="field"
                  value={preferredMentor}
                  onChange={(e) => setPreferredMentor(e.target.value)}
                >
                  {HUMAN_MENTORS.map((m) => (
                    <option key={m.name} value={m.name}>
                      {m.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-ink-soft">Discussion Focus</label>
                <select className="field" value={topic} onChange={(e) => setTopic(e.target.value)}>
                  <option value="Discuss my Assessment Results">Discuss Assessment Results</option>
                  <option value="Career & Degree Selection">Career & Degree Selection</option>
                  <option value="Skill Gap & Internship Plan">Skill Gap & Internship Plan</option>
                  <option value="Parent & Student Alignment">Parent & Student Alignment</option>
                </select>
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-ink-soft">Your Question</label>
              <textarea
                required
                rows={4}
                className="field min-h-[110px]"
                value={question}
                onChange={(e) => {
                  setQuestion(e.target.value);
                  setSubmittedInfo(null);
                }}
                placeholder="Describe your current education stage, dilemma, or career choice you want a mentor's perspective on..."
              />
            </div>

            <AnimatePresence mode="wait">
              {errorMsg ? (
                <motion.div
                  key="mentor-err"
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: DURATIONS.micro, ease: APPLE_EASE }}
                  className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{errorMsg}</span>
                </motion.div>
              ) : null}

              {submittedInfo ? (
                <motion.div
                  key="mentor-ok"
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: DURATIONS.micro, ease: APPLE_EASE }}
                  className="flex items-center gap-2 rounded-xl border border-[#BBF7D0] bg-[#ECFDF5] px-3.5 py-2.5 text-xs font-medium text-[#15803D]"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>
                    Your question has been saved to your NAVORA account for human mentor review.
                  </span>
                </motion.div>
              ) : null}
            </AnimatePresence>

            <label className="flex items-start gap-2 text-xs text-[#334663]">
              <input
                type="checkbox"
                checked={agreed}
                required
                onChange={(e) => setAgreed(e.target.checked)}
                className="mt-0.5"
              />
              <span>
                I am 18 or older, or my parent or guardian agrees to my using NAVORA. I have read the{" "}
                <Link to="/privacy" className="underline">
                  privacy policy
                </Link>
                .
              </span>
            </label>

            <Button type="submit" disabled={submitting || !agreed} loading={submitting}>
              {submitting ? "Submitting…" : "Send Question to Mentor"}
            </Button>
          </form>

          <aside className="space-y-4">
            <div className="card-surface p-6">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-[#0B1729]">Your Mentor Requests</h3>
                <Badge>{mentorRequests.length}</Badge>
              </div>
              {authLoading && mentorRequests.length === 0 ? (
                <MentorRequestsSkeleton />
              ) : mentorRequests.length === 0 ? (
                <p className="mt-3 text-xs leading-5 text-ink-mute">
                  No mentor sessions or questions submitted yet. Book a free 15-minute call or send a question to get started.
                </p>
              ) : (
                <ul className="mt-4 space-y-3">
                  {mentorRequests.slice(0, 5).map((req) => (
                    <li key={req.id} className="rounded-xl border border-[#E6EEF8] bg-[#F8FAFE] p-3 text-xs">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-[#0B1729]">
                          {req.type === "call" ? "1-on-1 Video Call" : "Written Mentor Review"}
                        </span>
                        <Badge tone="accent">{req.status}</Badge>
                      </div>
                      <p className="mt-1 text-ink-soft">{req.topic}</p>
                      {req.slot && (
                        <p className="mt-1 flex items-center gap-1 text-ink-mute">
                          <Clock className="h-3 w-3" /> {req.slot}
                        </p>
                      )}
                      {req.question && (
                        <p className="mt-1 line-clamp-2 text-ink-mute">“{req.question}”</p>
                      )}
                      <p className="mt-1.5 flex items-center gap-1 text-[11px] text-ink-faint">
                        <Calendar className="h-3 w-3" /> {formatDate(req.createdAt)}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </aside>
        </section>
      </div>

      {bookingMounted ? (
        <MentorBookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
      ) : null}
    </div>
  );
}
