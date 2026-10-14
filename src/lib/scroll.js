import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useReducedMotion } from "./motion";

/**
 * Smooth (inertial) scrolling for mouse wheels and trackpads, built on Lenis.
 * Touch screens keep their native momentum scrolling, and nothing here runs
 * for visitors who ask for reduced motion.
 *
 * Everything that moves the page goes through this file — locking it behind
 * the loader or the mobile menu, jumping to the top on navigation, scrolling
 * to a #section — so the smooth-scroll engine always knows about it.
 */

let lenis = null;
let locks = 0;

function applyLock() {
  document.documentElement.style.overflow = locks > 0 ? "hidden" : "";
  if (locks > 0) lenis?.stop();
  else lenis?.start();
}

/** Freezes the page. Returns the function that lets go again; locks stack. */
export function lockScroll() {
  locks += 1;
  applyLock();

  let released = false;
  return () => {
    if (released) return;
    released = true;
    locks -= 1;
    applyLock();
  };
}

/** Jumps to the top, or glides there with `{ smooth: true }`. */
export function scrollToTop({ smooth = false } = {}) {
  if (lenis) {
    if (smooth) lenis.scrollTo(0, { duration: 1.1 });
    else lenis.scrollTo(0, { immediate: true, force: true });
  } else {
    window.scrollTo({ top: 0, left: 0, behavior: smooth ? "smooth" : "instant" });
  }
}

export function scrollToElement(el) {
  if (lenis) {
    /* Lenis measures the page asynchronously. Right after a route has mounted
       its height is stale, and it would clamp the target to the old, shorter
       page — so measure again first. */
    lenis.resize();
    /* Lenis itself honours the target's `scroll-margin-top`, as the browser
       does, so a target can clear the floating header with `scroll-mt-*`. */
    lenis.scrollTo(el, { duration: 1.1 });
  } else {
    el.scrollIntoView();
  }
}

/** Mount once, near the root. */
export function useSmoothScroll() {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;

    const instance = new Lenis({
      autoRaf: true,
      lerp: 0.085,
      wheelMultiplier: 0.95,
    });

    lenis = instance;
    if (locks > 0) instance.stop(); // the loader got here first

    return () => {
      instance.destroy();
      if (lenis === instance) lenis = null;
    };
  }, [reduced]);
}
