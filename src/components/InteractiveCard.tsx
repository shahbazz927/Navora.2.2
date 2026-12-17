import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react";
import { Link, type LinkProps } from "react-router-dom";
import { CARD_HOVER_PRESETS, CARD_SPRING, CARD_TAP_PRESETS } from "../lib/motion";

export type InteractiveCardSize = "compact" | "default" | "large";

const MotionLink = motion.create(Link);

interface InteractiveCardBaseProps {
  children: ReactNode;
  size?: InteractiveCardSize;
  pressable?: boolean;
  className?: string;
}

type DivCardProps = InteractiveCardBaseProps &
  Omit<HTMLMotionProps<"div">, "children" | "className"> & {
    as?: "div";
  };

type ArticleCardProps = InteractiveCardBaseProps &
  Omit<HTMLMotionProps<"article">, "children" | "className"> & {
    as: "article";
  };

/**
 * Interactive surface wrapper (div or article) with subtle Apple-calibrated spring hover lift.
 * Respects prefers-reduced-motion automatically.
 */
export function InteractiveCard({
  as = "div",
  size = "default",
  pressable = false,
  className = "",
  children,
  ...props
}: DivCardProps | ArticleCardProps) {
  const prefersReduced = useReducedMotion();
  const hoverEffect = prefersReduced ? undefined : CARD_HOVER_PRESETS[size];
  const tapEffect = prefersReduced || !pressable ? undefined : CARD_TAP_PRESETS[size];
  const transition = prefersReduced ? undefined : CARD_SPRING;

  if (as === "article") {
    return (
      <motion.article
        whileHover={hoverEffect}
        whileTap={tapEffect}
        transition={transition}
        className={className}
        {...(props as HTMLMotionProps<"article">)}
      >
        {children}
      </motion.article>
    );
  }

  return (
    <motion.div
      whileHover={hoverEffect}
      whileTap={tapEffect}
      transition={transition}
      className={className}
      {...(props as HTMLMotionProps<"div">)}
    >
      {children}
    </motion.div>
  );
}

type InteractiveLinkCardProps = InteractiveCardBaseProps &
  Omit<LinkProps, "children" | "className"> &
  Omit<ComponentPropsWithoutRef<typeof MotionLink>, "children" | "className" | "to">;

/**
 * React Router Link card with subtle spring hover lift and tactile tap compression.
 */
export function InteractiveLinkCard({
  size = "default",
  pressable = true,
  className = "",
  children,
  ...props
}: InteractiveLinkCardProps) {
  const prefersReduced = useReducedMotion();

  return (
    <MotionLink
      whileHover={prefersReduced ? undefined : CARD_HOVER_PRESETS[size]}
      whileTap={prefersReduced || !pressable ? undefined : CARD_TAP_PRESETS[size]}
      transition={prefersReduced ? undefined : CARD_SPRING}
      className={className}
      {...props}
    >
      {children}
    </MotionLink>
  );
}

type InteractiveButtonCardProps = InteractiveCardBaseProps &
  Omit<HTMLMotionProps<"button">, "children" | "className">;

/**
 * Clickable button card with subtle spring hover lift and tactile tap compression.
 */
export function InteractiveButtonCard({
  type = "button",
  size = "default",
  pressable = true,
  className = "",
  children,
  ...props
}: InteractiveButtonCardProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.button
      type={type}
      whileHover={prefersReduced ? undefined : CARD_HOVER_PRESETS[size]}
      whileTap={prefersReduced || !pressable ? undefined : CARD_TAP_PRESETS[size]}
      transition={prefersReduced ? undefined : CARD_SPRING}
      className={className}
      {...props}
    >
      {children}
    </motion.button>
  );
}

type InteractiveLabelCardProps = InteractiveCardBaseProps &
  Omit<HTMLMotionProps<"label">, "children" | "className">;

/**
 * Selectable label card (for radio/checkbox option grids) with spring hover & press.
 */
export function InteractiveLabelCard({
  size = "default",
  pressable = true,
  className = "",
  children,
  ...props
}: InteractiveLabelCardProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.label
      whileHover={prefersReduced ? undefined : CARD_HOVER_PRESETS[size]}
      whileTap={prefersReduced || !pressable ? undefined : CARD_TAP_PRESETS[size]}
      transition={prefersReduced ? undefined : CARD_SPRING}
      className={className}
      {...props}
    >
      {children}
    </motion.label>
  );
}
