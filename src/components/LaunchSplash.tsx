import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { APPLE_EASE } from "../lib/motion";

interface LaunchSplashProps {
  onComplete?: () => void;
}

export function LaunchSplash({ onComplete }: LaunchSplashProps) {
  const [isExiting, setIsExiting] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) {
      const quickTimer = setTimeout(() => {
        onComplete?.();
      }, 150);
      return () => clearTimeout(quickTimer);
    }

    let finishTimer: ReturnType<typeof setTimeout> | undefined;
    const timer = setTimeout(() => {
      setIsExiting(true);
      finishTimer = setTimeout(() => {
        onComplete?.();
      }, 320);
    }, 950);

    return () => {
      clearTimeout(timer);
      if (finishTimer) clearTimeout(finishTimer);
    };
  }, [onComplete, shouldReduceMotion]);

  if (shouldReduceMotion) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: isExiting ? 0 : 1 }}
      transition={{ duration: 0.32, ease: APPLE_EASE }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-gradient-to-b from-[#CCE2FD] via-[#E2EFFD] to-[#FFFFFF] select-none"
      role="status"
      aria-label="Loading NAVORA"
    >
      <div className="flex flex-col items-center">
        {/* Logo with gentle scale entrance */}
        <motion.div
          initial={{ scale: 0.88, opacity: 0, y: 10 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ duration: 0.48, ease: APPLE_EASE }}
          className="relative flex items-center justify-center h-24 w-24 mb-3"
        >
          <img
            src="/images/navora-logo.png"
            alt="NAVORA"
            className="h-full w-full object-contain drop-shadow-md"
          />
        </motion.div>

        {/* Brand Title */}
        <motion.h1
          initial={{ y: 8, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.42, delay: 0.12, ease: APPLE_EASE }}
          className="text-[26px] font-semibold tracking-[0.08em] text-[#0B1729]"
        >
          NAVORA
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.42, delay: 0.2, ease: APPLE_EASE }}
          className="mt-1.5 text-[13px] font-medium tracking-wide text-[#52627C]"
        >
          Navigate Your Future
        </motion.p>

        {/* Subtle Progress Indicator */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0.6 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.4, delay: 0.24, ease: APPLE_EASE }}
          className="mt-6 h-1 w-20 rounded-full bg-[#1466E8]/20 overflow-hidden"
        >
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.72, delay: 0.22, ease: APPLE_EASE }}
            style={{ transformOrigin: "left" }}
            className="h-full w-full bg-[#1466E8] rounded-full"
          />
        </motion.div>
      </div>

      <div className="absolute bottom-8 text-[11px] font-medium text-[#73839B] tracking-wider uppercase">
        from NAVORA AI &amp; Mentorship
      </div>
    </motion.div>
  );
}
