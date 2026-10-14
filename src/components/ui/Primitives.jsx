import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { animate, useInView } from "framer-motion";
import { ChevronRight } from "lucide-react";
import Reveal from "./Reveal";

/* ── Layout ─────────────────────────────────────────────────────────────── */

export function Container({ children, className = "", size = "default" }) {
  const width = {
    narrow: "max-w-3xl",
    /* One width for every section, so edges line up down the whole page.
       `wide` is kept as an alias for older call sites. */
    default: "max-w-7xl",
    wide: "max-w-7xl",
  }[size];

  return (
    <div className={`mx-auto w-full ${width} px-5 sm:px-8 ${className}`}>
      {children}
    </div>
  );
}

/**
 * A full-width band. `tone` picks the palette every child reads from:
 * light · mist · deep (follow the theme) · dark · brand (always the same) —
 * see index.css.
 */
export function Section({
  children,
  tone = "light",
  spacing = "default",
  className = "",
  id,
  ...rest
}) {
  const pad = {
    default: "py-20 sm:py-24 lg:py-28",
    tight: "py-12 sm:py-14",
    /* The first block under a page header (filters, a form, a long read). */
    page: "py-14 sm:py-20",
    flush: "",
  }[spacing];

  return (
    <section
      id={id}
      className={`tone-${tone} relative bg-canvas text-copy ${pad} ${className}`}
      {...rest}
    >
      {children}
    </section>
  );
}

/* ── Section heading ────────────────────────────────────────────────────── */

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "center",
  className = "",
}) {
  const alignment =
    align === "left" ? "items-start text-left" : "items-center text-center";

  return (
    <div className={`flex flex-col ${alignment} ${className}`}>
      {eyebrow && (
        <Reveal>
          <p className="text-eyebrow">{eyebrow}</p>
        </Reveal>
      )}

      <Reveal delay={0.05} className={eyebrow ? "mt-4" : ""}>
        <h2 className="text-h2 max-w-3xl">{title}</h2>
      </Reveal>

      {lead && (
        <Reveal delay={0.1}>
          <p
            className={`text-lead mt-5 max-w-2xl ${
              align === "center" ? "mx-auto" : ""
            }`}
          >
            {lead}
          </p>
        </Reveal>
      )}
    </div>
  );
}

/* ── Icon tile ──────────────────────────────────────────────────────────── */

export function IconBadge({ icon: Icon, size = "md", className = "" }) {
  const box = size === "lg" ? "h-14 w-14 rounded-2xl" : "h-12 w-12 rounded-xl";

  return (
    <span
      className={`grid shrink-0 place-items-center bg-accent-soft text-accent ${box} ${className}`}
    >
      <Icon size={size === "lg" ? 26 : 22} strokeWidth={1.8} />
    </span>
  );
}

/* ── Animated counter ───────────────────────────────────────────────────── */

export function Counter({
  value,
  suffix = "",
  prefix = "",
  decimals = 0,
  suffixClassName = "",
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(v),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {display.toFixed(decimals)}
      <span className={suffixClassName}>{suffix}</span>
    </span>
  );
}

/* ── Inner-page header ──────────────────────────────────────────────────── */

export function PageHero({ crumb, title, lead, children }) {
  return (
    <header className="tone-deep relative overflow-hidden bg-canvas pt-32 pb-16 sm:pt-40 sm:pb-24">
      <div
        aria-hidden="true"
        className="absolute -top-32 -right-24 h-96 w-96 rounded-full bg-brand/10 blur-3xl"
      />

      <Container className="relative">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[0.8125rem] text-subtle">
          <Link to="/" className="transition-colors hover:text-heading">
            Home
          </Link>
          <ChevronRight size={14} aria-hidden="true" />
          <span className="font-semibold text-accent">{crumb}</span>
        </nav>

        <h1 className="text-h1 mt-6 max-w-3xl">{title}</h1>

        {lead && <p className="text-lead mt-6 max-w-2xl">{lead}</p>}

        {children && <div className="mt-9 flex flex-wrap gap-3">{children}</div>}
      </Container>

      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-hairline" />
    </header>
  );
}
