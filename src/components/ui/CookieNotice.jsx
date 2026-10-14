import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { setConsent, useConsent } from "../../lib/consent";
import { useIntro } from "../../lib/intro";
import { EASE } from "../../lib/motion";

/**
 * A small, non-blocking notice in the corner. It waits for the opening
 * sequence to finish and a moment more, so it never competes with it, and it
 * disappears for good once the visitor chooses. It is a notice, not a wall:
 * nothing on the page is disabled while it shows.
 */
export default function CookieNotice() {
  const consent = useConsent();
  const { ready } = useIntro();
  const [waited, setWaited] = useState(false);

  useEffect(() => {
    if (!ready) return;
    const id = setTimeout(() => setWaited(true), 1600);
    return () => clearTimeout(id);
  }, [ready]);

  return (
    <AnimatePresence>
      {consent === null && waited && (
        <motion.section
          role="region"
          aria-label="Cookie notice"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="tone-light fixed inset-x-3 bottom-3 z-120 rounded-[1.75rem] border border-heading/15 bg-canvas/90 p-5 shadow-[0_18px_70px_-24px_rgb(0_0_0/0.55),inset_0_1px_0_rgb(255_255_255/0.08)] backdrop-blur-xl backdrop-saturate-150 sm:inset-x-auto sm:bottom-5 sm:left-5 sm:max-w-[26rem] sm:p-6"
        >
          <p className="text-[0.9375rem] font-bold text-heading">Cookies, kept simple</p>
          <p className="mt-2 text-sm leading-relaxed text-copy">
            We store your theme choice so the site remembers it. Anything beyond
            that, like analytics, only runs if you say yes.{" "}
            <Link
              to="/privacy"
              className="font-semibold text-heading underline decoration-accent/60 underline-offset-4 hover:text-accent"
            >
              Privacy Policy
            </Link>
          </p>

          <div className="mt-5 flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => setConsent("all")}
              className="inline-flex h-10 items-center rounded-full bg-brand px-5 text-sm font-bold text-night transition-all duration-200 hover:bg-brand-400 active:translate-y-px"
            >
              Accept all
            </button>
            <button
              type="button"
              onClick={() => setConsent("essential")}
              className="inline-flex h-10 items-center rounded-full border border-heading/25 px-5 text-sm font-bold text-heading transition-colors hover:border-heading/50 hover:bg-heading/5"
            >
              Essential only
            </button>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
