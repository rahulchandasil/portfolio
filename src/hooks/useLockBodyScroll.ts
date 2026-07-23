import { useEffect } from "react";

/**
 * Prevents the page from scrolling behind an open overlay (e.g. the
 * mobile navigation menu) and restores the previous value on close.
 */
export function useLockBodyScroll(locked: boolean): void {
  useEffect(() => {
    if (!locked) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [locked]);
}
