import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Button from "../ui/Button";
import Magnetic from "../ui/Magnetic";
import ThemeToggle from "../ui/ThemeToggle";
import Logo from "../ui/Logo";
import { EASE, useReducedMotion } from "../../lib/motion";
import { useIntro } from "../../lib/intro";
import { lockScroll } from "../../lib/scroll";

const NAV = [
  { name: "Services", path: "/services" },
  { name: "Work", path: "/projects" },
  { name: "About", path: "/about" },
  { name: "Blog", path: "/blog" },
  { name: "Careers", path: "/careers" },
];

const MENU = [{ name: "Home", path: "/" }, ...NAV, { name: "Contact", path: "/contact" }];

/**
 * A floating, pill-shaped glass bar. It sits inset from the viewport edges over
 * whatever is behind it, firms up once the page scrolls, and carries a hairline
 * along its bottom edge that fills as you read down the page. Below `lg` the
 * links collapse into a full-screen menu.
 *
 * Colours come from the semantic tokens (via `tone-light`), so the same markup
 * is a dark glass bar in the dark theme and a white one in the light theme.
 */
export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const { ready } = useIntro();
  const reduced = useReducedMotion();

  /* Close the menu on navigation. Adjusted during render rather than in an
     effect so a stale open menu never paints over the new page — this also
     covers browser back/forward. */
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* While the menu is open: freeze the page behind it and let Esc close it. */
  useEffect(() => {
    if (!open) return;

    const unlockScroll = lockScroll();

    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);

    return () => {
      unlockScroll();
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <header className="tone-light fixed inset-x-3 top-3 z-100 sm:inset-x-5 sm:top-4">
      {/* Full-screen menu. Declared first so the bar below always stays on top
          of it — the toggle has to remain reachable to close it. */}
      <MobileMenu open={open} />

      <motion.div
        initial={reduced ? false : { opacity: 0, y: -18 }}
        animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: -18 }}
        transition={{ duration: 0.7, ease: EASE }}
        className={`relative flex h-[58px] items-center justify-between gap-4 overflow-hidden rounded-full border px-3.5 backdrop-blur-xl backdrop-saturate-150 transition-[background-color,border-color,box-shadow] duration-300 sm:h-[66px] sm:gap-6 sm:pr-4 sm:pl-5 ${
          scrolled
            ? "border-heading/18 bg-canvas/90 shadow-[0_18px_80px_-24px_rgb(0_0_0/0.5),inset_0_1px_0_rgb(255_255_255/0.08)]"
            : "border-heading/12 bg-canvas/70 shadow-[0_18px_70px_-30px_rgb(0_0_0/0.4),inset_0_1px_0_rgb(255_255_255/0.08)]"
        }`}
      >
        {/* Faint lime sheen along the bar */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgb(198_251_50/0.16),transparent_26%,transparent_74%,rgb(198_251_50/0.12))] opacity-50"
        />

        <Link
          to="/"
          aria-label="SweepCode — home"
          className="relative z-10 flex shrink-0 items-center"
        >
          <Logo className="h-8 w-auto sm:h-9" />
        </Link>

        <nav
          aria-label="Primary"
          className="relative z-10 hidden items-center gap-6 lg:flex xl:gap-7"
        >
          {NAV.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `group relative py-2 text-[0.8125rem] font-medium transition-colors duration-300 ${
                  isActive ? "text-heading" : "text-copy hover:text-heading"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.name}
                  {/* Underline draws in from the left on hover, stays on the current page */}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-0.5 h-px bg-accent transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isActive
                        ? "origin-left scale-x-100"
                        : "origin-right scale-x-0 group-hover:origin-left group-hover:scale-x-100"
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="relative z-10 flex items-center gap-3 sm:gap-4">
          <span className="hidden items-center gap-2 font-mono text-[10px] tracking-[0.08em] text-copy uppercase xl:inline-flex">
            <i className="h-[7px] w-[7px] rounded-full bg-brand shadow-[0_0_0_5px_rgb(198_251_50/0.1),0_0_18px_rgb(198_251_50/0.5)]" />
            Open for new projects
          </span>

          <ThemeToggle />

          <div className="hidden md:block">
            <Magnetic>
              <Link
                to="/contact"
                className="inline-flex min-h-[42px] items-center gap-3 rounded-full border border-heading bg-heading px-[17px] text-xs font-semibold text-canvas transition-all duration-300 hover:-translate-y-0.5 hover:border-brand hover:bg-brand hover:text-night"
              >
                Start a project
                <ArrowUpRight size={14} />
              </Link>
            </Magnetic>
          </div>

          {/* Two hairlines that fold into an X */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="relative grid h-[42px] w-[42px] place-items-center rounded-full text-heading lg:hidden"
          >
            <span
              aria-hidden="true"
              className={`absolute h-px w-[19px] bg-current transition-transform duration-300 ${
                open ? "rotate-45" : "-translate-y-[3.5px]"
              }`}
            />
            <span
              aria-hidden="true"
              className={`absolute h-px w-[19px] bg-current transition-transform duration-300 ${
                open ? "-rotate-45" : "translate-y-[3.5px]"
              }`}
            />
          </button>
        </div>

        {/* Reading progress, drawn along the bar's bottom edge */}
        <motion.span
          aria-hidden="true"
          className="absolute inset-x-5 bottom-0 z-20 h-px origin-left bg-linear-to-r from-accent via-brand to-accent"
          style={{ scaleX: progress }}
        />
      </motion.div>
    </header>
  );
}

/* ── Full-screen menu (below lg) ────────────────────────────────────────── */

function MobileMenu({ open }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          data-lenis-prevent
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-0 grid items-center overflow-y-auto bg-canvas/97 px-7 pt-28 pb-10 backdrop-blur-2xl lg:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col">
            {MENU.map((item, i) => (
              <motion.div
                key={item.path}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 + i * 0.045, duration: 0.5, ease: EASE }}
              >
                <NavLink
                  to={item.path}
                  end={item.path === "/"}
                  className={({ isActive }) =>
                    `flex items-baseline justify-between border-b border-hairline py-4 text-[clamp(2rem,9vw,3.5rem)] leading-none font-semibold tracking-tight transition-colors ${
                      isActive ? "text-accent" : "text-heading"
                    }`
                  }
                >
                  {item.name}
                  <span className="font-mono text-[11px] font-normal tracking-[0.08em] text-subtle">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </NavLink>
              </motion.div>
            ))}
          </nav>

          <Button to="/contact" size="lg" className="mt-8 w-full">
            Start a project
            <ArrowUpRight size={18} />
          </Button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
