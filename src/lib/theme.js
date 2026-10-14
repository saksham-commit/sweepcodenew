import { useSyncExternalStore } from "react";

/**
 * Site theme: "dark" (default) or "light".
 *
 * The source of truth is the `data-theme` attribute on <html> — CSS reads it,
 * and the inline script in index.html sets it before first paint so there is
 * never a flash of the wrong theme. The choice is remembered in localStorage.
 * The OS colour-scheme is deliberately ignored: the site is dark unless the
 * visitor picks light.
 */
const KEY = "sweepcode-theme";

const listeners = new Set();

const read = () =>
  document.documentElement.dataset.theme === "light" ? "light" : "dark";

function apply(theme) {
  document.documentElement.dataset.theme = theme;
  listeners.forEach((notify) => notify());
}

export function setTheme(theme) {
  apply(theme);

  try {
    localStorage.setItem(KEY, theme);
  } catch {
    /* storage blocked (private mode) — the choice just won't persist */
  }
}

export function toggleTheme() {
  const next = read() === "light" ? "dark" : "light";

  /* Where supported, cross-fade the whole page instead of snapping. */
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (document.startViewTransition && !reduced) {
    document.startViewTransition(() => setTheme(next));
  } else {
    setTheme(next);
  }
}

function subscribe(notify) {
  listeners.add(notify);

  /* Keep other open tabs in step. */
  const onStorage = (e) => {
    if (e.key === KEY && (e.newValue === "light" || e.newValue === "dark")) {
      apply(e.newValue);
    }
  };
  window.addEventListener("storage", onStorage);

  return () => {
    listeners.delete(notify);
    window.removeEventListener("storage", onStorage);
  };
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, read, () => "dark");
  return { theme, toggle: toggleTheme };
}
