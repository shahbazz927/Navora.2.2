import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, CheckCircle2, Compass, Globe, MessageSquare, X } from "lucide-react";
import { APPLE_EASE, modalBackdropVariants, modalPanelVariants } from "../lib/motion";

const steps = [
  {
    step: "01",
    title: "Select Your Stage",
    detail:
      "Start from Class 10, Class 12, Graduation, Study Abroad, or Parent Guidance so every question matches where you are today.",
    icon: Compass,
  },
  {
    step: "02",
    title: "Get Explainable Matches",
    detail:
      "Receive transparent 0–100 career and course scores with skill gaps, entrance routes, and salary benchmarks — never a black box.",
    icon: CheckCircle2,
  },
  {
    step: "03",
    title: "Follow Your 6-Month Roadmap",
    detail:
      "Turn matches into month-by-month skills, project ideas, global country comparisons, and 1-on-1 calls with human Career Mentors.",
    icon: Globe,
  },
];

export function WatchVideoModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    if (!open) return;
    setActiveStep(0);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [open]);

  const CurrentIcon = steps[activeStep].icon;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="How NAVORA works walkthrough"
          variants={modalBackdropVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1729]/60 p-4 backdrop-blur-xs"
        >
          <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
          <motion.div
            variants={modalPanelVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="relative z-10 w-full max-w-2xl overflow-hidden rounded-[24px] border border-[#E2EAF5] bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#E3E9F2] px-6 py-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1466E8] text-white">
                  <Compass className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-bold text-[#0B1729]">How NAVORA Works</p>
                  <p className="text-xs text-[#52627C]">3-step guide to your career path</p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close how it works guide"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F5F7FA] text-[#52627C] transition-[transform,background-color,color] duration-150 hover:bg-[#EAF0F8] hover:text-[#0B1729] active:scale-95"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="bg-gradient-to-br from-[#0B1729] via-[#122645] to-[#1466E8] p-6 text-white sm:p-8">
              <div className="flex items-center justify-between text-xs text-white/75">
                <span className="rounded-full bg-white/15 px-3 py-1 font-semibold">
                  Step {steps[activeStep].step} of 03
                </span>
                <span>NAVORA Career Guidance</span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={steps[activeStep].step}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: APPLE_EASE }}
                  className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center"
                >
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-white">
                    <CurrentIcon className="h-8 w-8" />
                  </div>
                  <div>
                    <h3 className="text-[21px] sm:text-[24px] font-semibold leading-[1.28] tracking-[-0.02em]">{steps[activeStep].title}</h3>
                    <p className="mt-2 text-sm leading-6 text-white/85">{steps[activeStep].detail}</p>
                  </div>
                </motion.div>
              </AnimatePresence>

          <div className="mt-6 grid grid-cols-3 gap-2">
            {steps.map((item, idx) => (
              <button
                key={item.step}
                type="button"
                onClick={() => setActiveStep(idx)}
                className={`rounded-xl border px-3 py-2 text-left text-xs transition ${
                  idx === activeStep
                    ? "border-white bg-white/20 text-white"
                    : "border-white/15 bg-white/5 text-white/70 hover:bg-white/10"
                }`}
              >
                <span className="block font-bold">{item.step}</span>
                <span className="mt-0.5 block truncate">{item.title}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 bg-[#F7FAFF] px-6 py-4">
          <Link
            to="/mentor"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#52627C] hover:text-[#0B1729]"
          >
            <MessageSquare className="h-3.5 w-3.5 text-[#1466E8]" />
            Or talk to a Career Mentor
          </Link>
          <Link
            to="/assessment"
            onClick={onClose}
            className="inline-flex items-center gap-2 rounded-full bg-[#1466E8] px-5 py-2.5 text-[15px] font-semibold tracking-[-0.007em] text-white shadow-sm hover:bg-[#1054C4]"
          >
            <span>Start Your Journey</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </motion.div>
    </motion.div>
      )}
    </AnimatePresence>
  );
}
