import type { Transition, Variants } from "motion/react";

/**
 * Apple-inspired Motion System for NAVORA
 * Smooth, intentional, physically believable transitions using transform and opacity only.
 */
export const APPLE_EASE = [0.16, 1, 0.3, 1] as const;
export const APPLE_EASE_SOFT = [0.22, 1, 0.36, 1] as const;
export const APPLE_EASE_OUT = [0.2, 0, 0, 1] as const;

export const DURATIONS = {
  micro: 0.15,     // 120-180ms
  button: 0.18,    // 150-200ms
  dropdown: 0.2,   // 180-250ms
  modal: 0.26,     // 220-300ms
  page: 0.28,      // 250-350ms
  section: 0.48,   // 400-600ms
} as const;

export const APPLE_SPRING: Transition = {
  type: "spring",
  stiffness: 380,
  damping: 32,
  mass: 0.85,
};

export const APPLE_SPRING_GENTLE: Transition = {
  type: "spring",
  stiffness: 280,
  damping: 28,
  mass: 0.9,
};

export const CARD_SPRING: Transition = {
  type: "spring",
  stiffness: 360,
  damping: 28,
  mass: 0.8,
};

export const CARD_HOVER_PRESETS = {
  compact: { y: -3, scale: 1.015 },
  default: { y: -3, scale: 1.01 },
  large: { y: -3, scale: 1.003 },
} as const;

export const CARD_TAP_PRESETS = {
  compact: { scale: 0.975 },
  default: { scale: 0.985 },
  large: { scale: 0.994 },
} as const;

export const VIEWPORT_ONCE = {
  once: true,
  amount: "some" as const,
};

export const pageTransitionVariants: Variants = {
  initial: { opacity: 0, y: 8 },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: DURATIONS.page,
      ease: APPLE_EASE,
    },
  },
};

export const modalBackdropVariants: Variants = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: { duration: DURATIONS.modal, ease: APPLE_EASE_OUT },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.2, ease: APPLE_EASE_OUT },
  },
};

export const modalPanelVariants: Variants = {
  initial: { opacity: 0, scale: 0.96, y: 10 },
  animate: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: DURATIONS.modal, ease: APPLE_EASE },
  },
  exit: {
    opacity: 0,
    scale: 0.97,
    y: 6,
    transition: { duration: 0.18, ease: APPLE_EASE_OUT },
  },
};

export const sheetPanelVariants: Variants = {
  initial: { opacity: 0, y: 24 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATIONS.modal, ease: APPLE_EASE },
  },
  exit: {
    opacity: 0,
    y: 20,
    transition: { duration: 0.2, ease: APPLE_EASE_OUT },
  },
};

export const dropdownVariants: Variants = {
  initial: { opacity: 0, y: -6, scale: 0.97 },
  animate: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: DURATIONS.dropdown, ease: APPLE_EASE },
  },
  exit: {
    opacity: 0,
    y: -4,
    scale: 0.98,
    transition: { duration: 0.15, ease: APPLE_EASE_OUT },
  },
};

export const drawerRightVariants: Variants = {
  initial: { x: "100%" },
  animate: {
    x: 0,
    transition: { duration: 0.28, ease: APPLE_EASE },
  },
  exit: {
    x: "100%",
    transition: { duration: 0.22, ease: APPLE_EASE_OUT },
  },
};

export const drawerLeftVariants: Variants = {
  initial: { x: "-100%" },
  animate: {
    x: 0,
    transition: { duration: 0.28, ease: APPLE_EASE },
  },
  exit: {
    x: "-100%",
    transition: { duration: 0.22, ease: APPLE_EASE_OUT },
  },
};

export const sectionRevealVariants: Variants = {
  initial: { opacity: 0, y: 18 },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: DURATIONS.section,
      ease: APPLE_EASE,
    },
  },
};

export const staggerContainerVariants: Variants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.04,
    },
  },
};

export const staggerItemVariants: Variants = {
  initial: { opacity: 0, y: 16 },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: DURATIONS.section,
      ease: APPLE_EASE,
    },
  },
};
