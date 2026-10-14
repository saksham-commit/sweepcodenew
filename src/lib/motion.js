import { useEffect, useState } from "react";

/* One easing curve for every transition — keeps the site on a single voice. */
export const EASE = [0.22, 1, 0.36, 1];

/**
 * Tracks the user's reduced-motion preference and stays live if they change
 * it. Every animated component checks this before moving anything.
 */
export function useReducedMotion() {
  const [reduced, setReduced] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return reduced;
}
