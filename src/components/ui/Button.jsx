import { Link } from "react-router-dom";

const BASE =
  "inline-flex items-center justify-center gap-2 rounded-full font-bold whitespace-nowrap " +
  "transition-all duration-200 active:translate-y-px " +
  "disabled:pointer-events-none disabled:opacity-50";

const SIZES = {
  sm: "h-10 px-4 text-sm",
  md: "h-12 px-6 text-[0.9375rem]",
  lg: "h-14 px-8 text-base",
};

const VARIANTS = {
  /* Lime fill, dark label — the one primary action per view. */
  primary:
    "bg-brand text-night hover:bg-brand-400 " +
    "shadow-[0_10px_24px_-12px_rgb(166_214_28/0.9)] hover:shadow-[0_14px_28px_-12px_rgb(166_214_28/1)]",

  /* Outline that follows the section tone: white-ish on dark, ink on light. */
  secondary:
    "border border-heading/25 text-heading hover:border-heading/50 hover:bg-heading/5",

  /* Solid dark — for use on the lime tone, where primary would vanish. */
  dark: "bg-night text-white hover:bg-night-3",

  /* Text-only with an arrow nudge. */
  link: "h-auto px-0 text-accent hover:gap-3",
};

export default function Button({
  children,
  to,
  href,
  variant = "primary",
  size = "md",
  className = "",
  ...rest
}) {
  const sizing = variant === "link" ? "" : SIZES[size];
  const cls = `${BASE} ${sizing} ${VARIANTS[variant]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={cls} {...rest}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={cls} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button className={cls} {...rest}>
      {children}
    </button>
  );
}
