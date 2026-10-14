import { useSyncExternalStore } from "react";

/**
 * State of the opening animation (galaxies → SWEEPCODE → hero background).
 *
 *   playing   – the full-screen loader is running; the page behind it waits
 *   revealing – the loader is dissolving; header and hero content come in
 *   done      – finished (or never started)
 *
 * It only plays when the site is opened on the home page, and never for
 * visitors who ask for reduced motion. It is decided once, when this module
 * loads, so the very first render already knows whether to hold the page back.
 */

/* false → play once per browser session instead of on every load.
   Visit /?intro=1 to force a replay, /?intro=0 to skip. */
export const PLAY_EVERY_LOAD = true;

const SEEN_KEY = "sweepcode-intro-seen";

function shouldPlay() {
  if (typeof window === "undefined") return false;
  if (window.location.pathname !== "/") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;

  const forced = new URLSearchParams(window.location.search).get("intro");
  if (forced === "0") return false;
  if (forced === "1") return true;

  if (!PLAY_EVERY_LOAD) {
    try {
      if (sessionStorage.getItem(SEEN_KEY)) return false;
    } catch {
      /* storage blocked — just play */
    }
  }

  return true;
}

let status = shouldPlay() ? "playing" : "done";
const listeners = new Set();

export function setIntroStatus(next) {
  if (next === status) return;
  status = next;

  if (next === "done") {
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      /* ignore */
    }
  }

  listeners.forEach((notify) => notify());
}

const subscribe = (notify) => {
  listeners.add(notify);
  return () => listeners.delete(notify);
};

export function useIntro() {
  const current = useSyncExternalStore(
    subscribe,
    () => status,
    () => "done",
  );

  /* `ready` flips as soon as the loader starts dissolving — that's the cue for
     the header and hero content to animate in. */
  return { status: current, ready: current !== "playing" };
}
