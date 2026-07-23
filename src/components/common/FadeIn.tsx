import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface FadeInProps {
  children: ReactNode;
  /** Stagger delay in seconds, useful for sequencing sibling elements. */
  delay?: number;
  /** Pixels the element travels upward while fading in. */
  distance?: number;
  className?: string;
  as?: "div" | "span";
}

/**
 * Wraps content in a fade-up-on-scroll animation. Triggers once when the
 * element enters the viewport so re-scrolling doesn't replay it.
 */
export function FadeIn({
  children,
  delay = 0,
  distance = 24,
  className,
  as = "div",
}: FadeInProps) {
  const MotionTag = as === "span" ? motion.span : motion.div;

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </MotionTag>
  );
}
