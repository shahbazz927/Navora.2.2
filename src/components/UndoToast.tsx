import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { APPLE_EASE, DURATIONS } from "../lib/motion";

export function UndoToast({
  message,
  onUndo,
  onDismiss,
}: {
  message: string;
  onUndo: () => void;
  onDismiss: () => void;
}) {
  const dismissRef = useRef(onDismiss);
  dismissRef.current = onDismiss;

  useEffect(() => {
    const timeout = window.setTimeout(() => dismissRef.current(), 5000);
    return () => window.clearTimeout(timeout);
  }, [message]);

  return (
    <motion.div
      role="region"
      aria-label="Undo"
      initial={{ opacity: 0, y: 16, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 12, scale: 0.98 }}
      transition={{ duration: DURATIONS.modal, ease: APPLE_EASE }}
      className="fixed inset-x-4 bottom-[calc(4.5rem+env(safe-area-inset-bottom))] z-50 mx-auto flex max-w-md items-center justify-between gap-4 rounded-card border border-paper/10 bg-ink px-4 py-3 text-sm text-paper shadow-overlay lg:bottom-6"
    >
      <p role="status" aria-live="polite" className="min-w-0 truncate">
        {message}
      </p>
      <button
        type="button"
        onClick={onUndo}
        className="shrink-0 touch-manipulation rounded-control px-2 py-1.5 font-medium underline decoration-paper/40 underline-offset-4 transition-[transform,background-color] duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-paper/10 active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper motion-reduce:active:scale-100"
      >
        Undo
      </button>
    </motion.div>
  );
}
