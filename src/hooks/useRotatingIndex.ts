import { useEffect, useState } from "react";

/**
 * Cycles an index from 0..length-1 on a fixed interval. Used to rotate
 * the hero's role titles ("Backend Developer" / "MERN Stack Developer").
 * Pauses automatically if the user prefers reduced motion.
 */
export function useRotatingIndex(length: number, intervalMs = 2600): number {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (length <= 1) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % length);
    }, intervalMs);

    return () => window.clearInterval(id);
  }, [length, intervalMs]);

  return index;
}
