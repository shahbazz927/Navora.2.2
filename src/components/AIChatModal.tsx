import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Bot, Send, User, Video, X } from "lucide-react";
import { useApp } from "../context/AppContext";
import { modalBackdropVariants, modalPanelVariants } from "../lib/motion";
import { askMentor, type MentorMessage } from "../services/aiMentor";
import { AIChatReplySkeleton } from "./Skeletons";

interface AIChatModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenMentorBooking: () => void;
}

const INITIAL_SUGGESTIONS = [
  "What are the best career paths after Class 12 PCM?",
  "How do I choose between BBA and BA Economics?",
  "What skills should a Data Science student build?",
  "How do I plan for studying abroad in Germany or UK?",
];

function buildWelcomeMessage(userName: string | undefined, remaining: number): MentorMessage {
  return {
    role: "assistant",
    content: `Hello${userName ? `, ${userName}` : ""}! I am your NAVORA AI Career Assistant. You have ${remaining} of 10 free messages remaining. What career, degree, or skill questions can I help you with today?`,
  };
}

export function AIChatModal({ isOpen, onClose, onOpenMentorBooking }: AIChatModalProps) {
  const { user, latest, aiMessagesRemaining, decrementAiMessage } = useApp();
  const [messages, setMessages] = useState<MentorMessage[]>(() => [
    buildWelcomeMessage(user.isGuest ? undefined : user.name, aiMessagesRemaining),
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorNotice, setErrorNotice] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setErrorNotice(null);
    setMessages((curr) => {
      if (curr.length <= 1) {
        return [buildWelcomeMessage(user.isGuest ? undefined : user.name, aiMessagesRemaining)];
      }
      return curr;
    });
  }, [isOpen, user.isGuest, user.name, aiMessagesRemaining]);

  async function handleSend(textToSend?: string) {
    const prompt = (textToSend ?? input).trim();
    if (!prompt || loading) return;

    if (aiMessagesRemaining <= 0) {
      setErrorNotice("You have used all 10 free messages. Sign in or upgrade to NAVORA Pro to continue chatting.");
      return;
    }

    const nextMessages: MentorMessage[] = [...messages, { role: "user", content: prompt }];
    setMessages(nextMessages);
    setInput("");
    setErrorNotice(null);
    setLoading(true);

    const context = {
      profile: latest?.result.profile
        ? {
            stage: latest.result.profile.stage,
            streamLabel: latest.result.profile.streamLabel,
            degreeName: latest.result.profile.degreeName,
            yearStage: latest.result.profile.yearStage,
            goals: latest.result.profile.goals,
            specialization: latest.result.profile.specialization,
          }
        : undefined,
      topRoles:
        latest?.kind === "degree"
          ? latest.result.recommendations.ranked.map((r) => ({ role: r.job.role, score: r.score }))
          : undefined,
      skillGaps:
        latest?.kind === "degree"
          ? latest.result.recommendations.prioritySkillGaps.map((g) => g.skill)
          : undefined,
    };

    const res = await askMentor(nextMessages, context);
    setLoading(false);

    if (res.ok) {
      decrementAiMessage();
      setMessages([...nextMessages, { role: "assistant", content: res.text }]);
    } else {
      setErrorNotice(
        `${res.error} No free message credit was deducted. You can still book a free 15-minute Human Career Mentor call below.`,
      );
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
          role="dialog"
          aria-modal="true"
          aria-label="AI Career Assistant"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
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
            className="relative z-10 flex w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-[#DCE6F5] bg-white shadow-2xl max-h-[85vh]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#E8EFF8] bg-gradient-to-r from-[#EEF5FD] to-white p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#1466E8] text-white shadow-sm">
                  <Bot className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-[17px] sm:text-[18px] font-semibold tracking-[-0.01em] text-[#0B1729]">AI Career Assistant</h3>
                    <span className="rounded-full bg-[#EAF2FE] px-2.5 py-0.5 text-[11px] font-semibold text-[#1466E8]">
                      {aiMessagesRemaining} / 10 Free Messages
                    </span>
                  </div>
                  <p className="text-xs text-[#52627C]">Instant answers to your career, degree, and study questions</p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close assistant"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#DCE6F5] bg-white text-[#52627C] transition-[transform,background-color,color] duration-150 hover:bg-[#F5F7FA] hover:text-[#0B1729] active:scale-95"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

        {/* Chat Scroll Area */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 max-h-[50vh] bg-[#FAFBFD]">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`flex items-start gap-3 ${m.role === "user" ? "flex-row-reverse" : ""}`}
            >
              <div
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                  m.role === "user"
                    ? "bg-[#0B1729] text-white"
                    : "bg-[#1466E8] text-white"
                }`}
              >
                {m.role === "user" ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
              </div>
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-3 text-xs sm:text-sm leading-relaxed ${
                  m.role === "user"
                    ? "bg-[#0B1729] text-white rounded-tr-xs"
                    : "border border-[#E2ECF9] bg-white text-[#0B1729] shadow-2xs rounded-tl-xs"
                }`}
              >
                <p className="whitespace-pre-wrap">{m.content}</p>
              </div>
            </div>
          ))}

          {loading && <AIChatReplySkeleton />}
        </div>

        {/* Suggestion Pills */}
        {messages.length < 3 && !loading && (
          <div className="border-t border-[#EEF3FA] bg-white px-5 py-3">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B] mb-2">
              Suggested questions
            </p>
            <div className="flex flex-wrap gap-1.5">
              {INITIAL_SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => void handleSend(s)}
                  className="rounded-full border border-[#DCE6F5] bg-[#F5F8FE] px-3 py-1.5 text-xs text-[#334663] hover:border-[#1466E8] hover:bg-[#EAF2FE] transition"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {errorNotice && (
          <div className="bg-amber-50 border-t border-amber-200 px-5 py-2.5 text-xs font-semibold text-amber-800">
            {errorNotice}
          </div>
        )}

        {/* Input Bar */}
        <div className="border-t border-[#E8EFF8] bg-white p-4">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void handleSend();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                aiMessagesRemaining > 0
                  ? "Type your career or education question..."
                  : "Free messages exhausted. Sign in or upgrade."
              }
              disabled={aiMessagesRemaining <= 0 || loading}
              className="field flex-1"
            />
            <button
              type="submit"
              disabled={!input.trim() || aiMessagesRemaining <= 0 || loading}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1466E8] text-white shadow-sm transition hover:bg-[#1054C4] disabled:opacity-50"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
          <p className="mt-2 text-[11px] leading-4 text-[#52627C]">
            Your question and a short summary of your profile are sent to Google&apos;s Gemini to
            write the answer. Don&apos;t type phone numbers or ID numbers.
          </p>
          <div className="mt-2.5 flex flex-wrap items-center justify-between text-[11px] text-[#52627C]">
            <span>Need human advice instead?</span>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenMentorBooking();
              }}
              className="font-semibold text-[#1466E8] hover:underline flex items-center gap-1"
            >
              <Video className="h-3 w-3" /> Book 15-min human call <ArrowRight className="h-3 w-3" />
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
      )}
    </AnimatePresence>
  );
}
