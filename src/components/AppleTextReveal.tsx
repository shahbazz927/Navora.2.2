import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { APPLE_EASE, DURATIONS, VIEWPORT_ONCE } from "../lib/motion";

interface AppleHeadingProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span" | "div";
  immediate?: boolean;
}

/**
 * AppleHeading: Smooth bottom-to-top line reveal with overflow clipping mask.
 */
export function AppleHeading({
  children,
  className = "",
  delay = 0,
  as = "h2",
  immediate = false,
}: AppleHeadingProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    if (as === "span") {
      return <span className={`block ${className}`}>{children}</span>;
    }
    const FallbackTag = as as React.ElementType;
    return <FallbackTag className={className}>{children}</FallbackTag>;
  }

  if (as === "span") {
    return (
      <span className="block overflow-hidden py-0.5 -my-0.5">
        <motion.span
          initial={{ y: "105%", opacity: 0 }}
          animate={immediate ? { y: "0%", opacity: 1 } : undefined}
          whileInView={!immediate ? { y: "0%", opacity: 1 } : undefined}
          viewport={!immediate ? VIEWPORT_ONCE : undefined}
          transition={{
            duration: 0.52,
            delay,
            ease: APPLE_EASE,
          }}
          className={`block ${className}`}
        >
          {children}
        </motion.span>
      </span>
    );
  }

  const Tag = (motion as unknown as Record<string, React.ElementType>)[as] || motion.h2;

  return (
    <div className="overflow-hidden py-1 -my-1">
      <Tag
        initial={{ y: "105%", opacity: 0 }}
        animate={immediate ? { y: "0%", opacity: 1 } : undefined}
        whileInView={!immediate ? { y: "0%", opacity: 1 } : undefined}
        viewport={!immediate ? VIEWPORT_ONCE : undefined}
        transition={{
          duration: 0.52,
          delay,
          ease: APPLE_EASE,
        }}
        className={className}
      >
        {children}
      </Tag>
    </div>
  );
}

interface AppleLetterRevealProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  immediate?: boolean;
}

/**
 * AppleLetterReveal: Smooth character-by-character bottom-to-top stagger reveal (Apple style).
 */
export function AppleLetterReveal({
  text,
  className = "",
  delay = 0,
  stagger = 0.018,
  immediate = false,
}: AppleLetterRevealProps) {
  const shouldReduceMotion = useReducedMotion();
  const letters = Array.from(text);

  if (shouldReduceMotion) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span className={`inline-flex flex-wrap ${className}`}>
      {letters.map((char, i) => (
        <span key={`${char}-${i}`} className="overflow-hidden inline-block py-1 -my-1 px-4 -mx-4">
          <motion.span
            initial={{ y: "105%", opacity: 0 }}
            animate={immediate ? { y: "0%", opacity: 1 } : undefined}
            whileInView={!immediate ? { y: "0%", opacity: 1 } : undefined}
            viewport={!immediate ? VIEWPORT_ONCE : undefined}
            transition={{
              duration: 0.48,
              delay: delay + i * stagger,
              ease: APPLE_EASE,
            }}
            className="inline-block whitespace-pre"
          >
            {char}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

interface AppleWordRevealProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  immediate?: boolean;
}

/**
 * AppleWordReveal: Smooth word-by-word bottom-to-top stagger reveal.
 */
export function AppleWordReveal({
  text,
  className = "",
  delay = 0,
  stagger = 0.055,
  immediate = false,
}: AppleWordRevealProps) {
  const shouldReduceMotion = useReducedMotion();
  const words = text.split(" ");

  if (shouldReduceMotion) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span className={`inline-flex flex-wrap ${className}`}>
      {words.map((word, i) => (
        <span key={`${word}-${i}`} className="overflow-hidden inline-block py-1 -my-1 mr-[0.25em]">
          <motion.span
            initial={{ y: "105%", opacity: 0 }}
            animate={immediate ? { y: "0%", opacity: 1 } : undefined}
            whileInView={!immediate ? { y: "0%", opacity: 1 } : undefined}
            viewport={!immediate ? VIEWPORT_ONCE : undefined}
            transition={{
              duration: 0.5,
              delay: delay + i * stagger,
              ease: APPLE_EASE,
            }}
            className="inline-block"
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

interface AppleParagraphProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

/**
 * AppleParagraph: Gentle bottom-to-top fade and rise for body paragraphs.
 */
export function AppleParagraph({
  children,
  className = "",
  delay = 0.14,
  immediate = false,
}: AppleParagraphProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <p className={className}>{children}</p>;
  }

  return (
    <motion.p
      initial={{ y: 14, opacity: 0 }}
      animate={immediate ? { y: 0, opacity: 1 } : undefined}
      whileInView={!immediate ? { y: 0, opacity: 1 } : undefined}
      viewport={!immediate ? VIEWPORT_ONCE : undefined}
      transition={{
        duration: 0.5,
        delay,
        ease: APPLE_EASE,
      }}
      className={className}
    >
      {children}
    </motion.p>
  );
}

interface AppleCardRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

/**
 * AppleCardReveal: Subtle card entrance with elevation and gentle scale.
 */
export function AppleCardReveal({
  children,
  className = "",
  delay = 0,
  immediate = false,
}: AppleCardRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ y: 18, opacity: 0, scale: 0.985 }}
      animate={immediate ? { y: 0, opacity: 1, scale: 1 } : undefined}
      whileInView={!immediate ? { y: 0, opacity: 1, scale: 1 } : undefined}
      viewport={!immediate ? VIEWPORT_ONCE : undefined}
      transition={{
        duration: DURATIONS.section,
        delay,
        ease: APPLE_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * AppleSectionReveal: Smooth entrance for content blocks & sections.
 */
export function AppleSectionReveal({
  children,
  className = "",
  delay = 0,
  immediate = false,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ y: 16, opacity: 0 }}
      animate={immediate ? { y: 0, opacity: 1 } : undefined}
      whileInView={!immediate ? { y: 0, opacity: 1 } : undefined}
      viewport={!immediate ? VIEWPORT_ONCE : undefined}
      transition={{
        duration: DURATIONS.section,
        delay,
        ease: APPLE_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * AppleStaggerGroup & AppleStaggerItem: Clean staggered list/grid reveals.
 */
export function AppleStaggerGroup({
  children,
  className = "",
  stagger = 0.06,
  immediate = false,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  immediate?: boolean;
}) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="initial"
      animate={immediate ? "animate" : undefined}
      whileInView={!immediate ? "animate" : undefined}
      viewport={!immediate ? VIEWPORT_ONCE : undefined}
      variants={{
        initial: {},
        animate: {
          transition: {
            staggerChildren: stagger,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function AppleStaggerItem({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={{
        initial: { opacity: 0, y: 14 },
        animate: {
          opacity: 1,
          y: 0,
          transition: {
            duration: DURATIONS.section,
            ease: APPLE_EASE,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * AppleImageReveal: Subtle scale and opacity settle for editorial images.
 */
export function AppleImageReveal({
  children,
  className = "",
  delay = 0.08,
  immediate = false,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.025 }}
      animate={immediate ? { opacity: 1, scale: 1 } : undefined}
      whileInView={!immediate ? { opacity: 1, scale: 1 } : undefined}
      viewport={!immediate ? VIEWPORT_ONCE : undefined}
      transition={{
        duration: 0.56,
        delay,
        ease: APPLE_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
