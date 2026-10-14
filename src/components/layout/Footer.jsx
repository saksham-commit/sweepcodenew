import { Link } from "react-router-dom";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import Logo from "../ui/Logo";
import SubscribeForm from "../ui/SubscribeForm";
import { SOCIAL_ICONS } from "../../lib/icons";
import { WHATSAPP_URL } from "../../lib/contact";
import { scrollToTop } from "../../lib/scroll";
import { COMPANY, SOCIALS } from "../../content/site";

/* Kept short on purpose: the header already carries the full navigation. */
const LINKS = [
  { name: "Services", to: "/services" },
  { name: "Work", to: "/projects" },
  { name: "About", to: "/about" },
  { name: "Blog", to: "/blog" },
  { name: "Careers", to: "/careers" },
  { name: "Contact", to: "/contact" },
];

/* The same glass recipe as the header bar (components/layout/Header.jsx), so
   the two read as one family: a hairline edge, a translucent fill, a soft drop
   shadow, and the faint lime sheen. */
const GLASS =
  "relative overflow-hidden border border-heading/12 bg-canvas/70 backdrop-blur-xl backdrop-saturate-150 " +
  "shadow-[0_18px_70px_-30px_rgb(0_0_0/0.4),inset_0_1px_0_rgb(255_255_255/0.08)]";

const SHEEN =
  "pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgb(198_251_50/0.16),transparent_26%,transparent_74%,rgb(198_251_50/0.12))] opacity-50";

const EYEBROW = "text-label";

/**
 * Two floating glass shapes that line up edge to edge with the header: a large
 * rounded panel and, beneath it, a pill bar exactly as tall as the header's.
 * Both are inset from the viewport by the same amount the header is (12px,
 * 20px from `sm` up), so their width matches it.
 *
 * Inside the panel there's one thing to do and a few places to go: sign up on
 * the left; on the right a handful of oval links and one way to say hello.
 *
 * The strip behind keeps the deep tone so the footer joins the section above;
 * the panels use the light tone's tokens — as the header does — so they look
 * the same in either theme.
 */
export default function Footer() {
  return (
    <footer className="tone-deep border-t border-hairline bg-canvas px-3 pt-6 pb-3 text-copy sm:px-5 sm:pt-8 sm:pb-5">
      <div className="tone-light flex flex-col gap-3 sm:gap-4">
        <div className={`${GLASS} rounded-[2rem] sm:rounded-[3rem]`}>
          <span aria-hidden="true" className={SHEEN} />

          <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-12 px-7 py-12 sm:px-12 sm:py-14 lg:grid-cols-[1fr_1.1fr] lg:gap-0 lg:px-16 lg:py-16">
            {/* Sign up */}
            <div className="lg:pr-12 xl:pr-16">
              <Link to="/" aria-label="SweepCode — home" className="inline-block">
                <Logo className="h-10 w-auto" />
              </Link>

              <h2 className="text-h2 mt-9 max-w-md">
                Stay <span className="text-accent">in the loop</span>
              </h2>
              <p className="mt-3 max-w-md text-[0.9375rem] leading-relaxed">
                Notes from the studio, new case studies, and what we&rsquo;re
                building next — in your inbox.
              </p>

              <SubscribeForm className="mt-7 max-w-md" />
            </div>

            {/* Places to go */}
            <div className="flex flex-col justify-between gap-10 max-lg:border-t max-lg:border-hairline max-lg:pt-10 lg:border-l lg:border-hairline lg:pl-10 xl:pl-12">
              <nav aria-label="Footer">
                <p className={EYEBROW}>Explore</p>
                <ul className="mt-5 grid grid-cols-3 gap-2 sm:flex sm:justify-between">
                  {LINKS.map((l) => (
                    <li key={l.name} className="sm:shrink-0">
                      <Link
                        to={l.to}
                        className="flex items-center justify-center rounded-full border border-hairline px-3.5 py-2 text-[0.8125rem] font-semibold whitespace-nowrap lg:px-2.5 lg:text-xs xl:px-3.5 xl:text-[0.8125rem] text-copy transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:text-heading"
                      >
                        {l.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              <div>
                <p className={EYEBROW}>Say hello</p>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="group mt-3 inline-flex items-center gap-2 text-[clamp(1.25rem,1rem+1vw,1.75rem)] font-bold tracking-tight text-heading transition-colors hover:text-accent"
                >
                  {COMPANY.email}
                  <ArrowUpRight
                    size={22}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
                <p className="mt-2 text-sm text-subtle">
                  {COMPANY.location} ·{" "}
                  <a
                    href={`tel:${COMPANY.phone.replace(/\s/g, "")}`}
                    className="transition-colors hover:text-accent"
                  >
                    {COMPANY.phone}
                  </a>{" "}
                  ·{" "}
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-accent"
                  >
                    WhatsApp
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </p>

                <ul aria-label="Social media" className="mt-5 flex flex-wrap gap-2.5">
                  {SOCIALS.map(({ id, label, url }) => {
                    const Icon = SOCIAL_ICONS[id];

                    return (
                      <li key={id}>
                        <a
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${COMPANY.name} on ${label} (opens in a new tab)`}
                          className="grid h-10 w-10 place-items-center rounded-full border border-hairline text-copy transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:bg-accent-soft hover:text-accent"
                        >
                          <Icon size={16} />
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Bar — same height and shape as the header */}
        <div
          className={`${GLASS} flex h-[58px] items-center justify-between gap-4 rounded-full pr-3.5 pl-6 text-xs text-subtle sm:h-[66px] sm:pr-4 sm:pl-8 sm:text-sm`}
        >
          <span aria-hidden="true" className={SHEEN} />

          <p className="relative z-10">
            <span className="sm:hidden">
              © {new Date().getFullYear()} {COMPANY.name}
            </span>
            <span className="hidden sm:inline">
              © {new Date().getFullYear()} {COMPANY.name}. All rights reserved.
            </span>
          </p>

          <nav aria-label="Legal" className="relative z-10 flex items-center gap-3 sm:gap-5">
            <Link to="/privacy" className="transition-colors hover:text-accent">
              Privacy<span className="hidden sm:inline"> Policy</span>
            </Link>
            <Link to="/terms" className="transition-colors hover:text-accent">
              Terms<span className="hidden sm:inline"> of Service</span>
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => scrollToTop({ smooth: true })}
            aria-label="Back to top"
            className="relative z-10 grid h-[42px] w-[42px] shrink-0 place-items-center rounded-full border border-heading/20 text-heading transition-all duration-300 hover:-translate-y-0.5 hover:border-brand hover:bg-brand hover:text-night"
          >
            <ArrowUp size={16} strokeWidth={2.2} />
          </button>
        </div>
      </div>
    </footer>
  );
}
