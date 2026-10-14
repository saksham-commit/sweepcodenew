import { useSyncExternalStore } from "react";

/**
 * The visitor's cookie choice, remembered in this browser.
 *
 *   null        – not asked yet (the notice is showing)
 *   "essential" – only what the site needs (theme, this choice)
 *   "all"       – optional tools such as analytics may run
 *
 * Nothing optional runs on the site yet. When analytics is added, gate it on
 * `getConsent() === "all"` (and re-check with `useConsent()` in React).
 */

const KEY = "sweepcode-cookies";

function read() {
  try {
    const saved = localStorage.getItem(KEY);
    return saved === "all" || saved === "essential" ? saved : null;
  } catch {
    return null; // storage blocked — treat as "not asked"
  }
}

let choice = typeof window === "undefined" ? null : read();
const listeners = new Set();

export const getConsent = () => choice;

export function setConsent(next) {
  choice = next;

  try {
    localStorage.setItem(KEY, next);
  } catch {
    /* blocked: the choice still holds for this visit */
  }

  listeners.forEach((notify) => notify());
}

const subscribe = (notify) => {
  listeners.add(notify);
  return () => listeners.delete(notify);
};

export function useConsent() {
  return useSyncExternalStore(subscribe, getConsent, () => null);
}
