import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import Reveal from "../ui/Reveal";
import { Container, Section, SectionHeading } from "../ui/Primitives";
import { SERVICE_ICONS } from "../../lib/icons";
import { SERVICES } from "../../content/site";

/**
 * Home-page services. On a desktop the five services are tall, narrow panels
 * side by side; the one under the cursor (or with keyboard focus) swells
 * sideways to show its picture and details while the others fold back into
 * slim strips. Below `lg` there's no hover, so each service is simply a card.
 *
 * Pictures are /public/services/<service id>.jpg.
 */
export default function ServicesOverview() {
  /* The first panel starts open, and the last one you touched stays open. */
  const [active, setActive] = useState(0);

  return (
    <Section tone="light" id="services">
      <Container size="wide">
        <SectionHeading
          eyebrow="What we do"
          title={
            <>
              End-to-end software services, <span className="hl">under one roof</span>
            </>
          }
          lead="From the first sketch to production support — one team, one thread, and no handoffs between agencies."
        />

        {/* Desktop: panels that open sideways */}
        <Reveal className="mt-14 hidden lg:block">
          <div className="flex h-[34rem] gap-3 xl:h-[36rem]">
            {SERVICES.map((service, i) => (
              <Panel
                key={service.id}
                service={service}
                active={active === i}
                onActivate={() => setActive(i)}
              />
            ))}
          </div>
        </Reveal>

        {/* Tablet / phone: one card per service */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:hidden">
          {SERVICES.map((service, i) => (
            <Reveal key={service.id} delay={(i % 2) * 0.07} className="h-full">
              <StackCard service={service} />
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}

/* ── One tall panel ─────────────────────────────────────────────────────────
   The width animation is just `flex-grow` (1 → 6). The open content has a fixed
   width and is pinned to the panel's corner, so it never re-wraps while the
   panel is moving — it is revealed, not squeezed. The text is always white:
   it sits on a picture, not on the page. */

function Panel({ service, active, onActivate }) {
  const Icon = SERVICE_ICONS[service.id];

  return (
    <Link
      to={`/services#${service.id}`}
      aria-label={`${service.title} — learn more`}
      onMouseEnter={onActivate}
      onFocus={onActivate}
      style={{ flexGrow: active ? 6 : 1, flexBasis: 0 }}
      className="group relative isolate min-w-0 overflow-hidden rounded-3xl border border-hairline bg-night shadow-card transition-[flex-grow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
    >
      <img
        src={`/services/${service.id}.jpg`}
        alt=""
        width={1280}
        height={1000}
        loading="lazy"
        decoding="async"
        className={`absolute inset-0 -z-10 h-full w-full object-cover transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          active
            ? "scale-100 brightness-100 saturate-100"
            : "scale-110 brightness-[0.42] saturate-50"
        }`}
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-black/85 via-black/15 to-transparent" />
      {/* Only while open: a light shade down the left, so the copy doesn't sit
          on the busiest part of the picture. */}
      <div
        className={`absolute inset-0 -z-10 bg-linear-to-r from-black/75 via-black/35 via-55% to-transparent transition-opacity duration-700 ${
          active ? "opacity-100" : "opacity-0"
        }`}
      />

      <span className="absolute top-6 left-6 font-mono text-xs tracking-[0.2em] text-white/70">
        {service.index}
      </span>

      {/* Folded: the name, running up the strip */}
      <span
        aria-hidden="true"
        className={`absolute bottom-6 left-6 rotate-180 text-[1.375rem] leading-none font-bold tracking-tight whitespace-nowrap text-white transition-opacity duration-300 [writing-mode:vertical-rl] ${
          active ? "opacity-0" : "opacity-100 delay-300"
        }`}
      >
        {service.title}
      </span>

      {/* Open: everything about the service */}
      <div
        className={`absolute bottom-0 left-0 w-[32rem] p-8 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] [text-shadow:0_1px_14px_rgb(0_0_0/0.65)] ${
          active
            ? "translate-y-0 opacity-100 delay-300"
            : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand text-night">
          <Icon size={22} strokeWidth={1.8} />
        </span>

        <h3 className="mt-5 text-[1.875rem] leading-tight font-extrabold tracking-tight text-white">
          {service.title}
        </h3>

        <p className="mt-3 text-[0.9375rem] leading-relaxed text-white/75">
          {service.summary}
        </p>

        <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2">
          {service.capabilities.map((cap) => (
            <li key={cap} className="flex items-center gap-2 text-[0.8125rem] font-semibold text-white">
              <Check size={14} className="shrink-0 text-brand" strokeWidth={2.5} />
              {cap}
            </li>
          ))}
        </ul>

        <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-night transition-transform duration-300 group-hover:-translate-y-0.5">
          Explore {service.title}
          <ArrowUpRight size={16} />
        </span>
      </div>
    </Link>
  );
}

/* ── The same service as a plain card (tablet / phone) ──────────────────── */

function StackCard({ service }) {
  return (
    <Link
      to={`/services#${service.id}`}
      className="group relative isolate flex h-full min-h-[22rem] flex-col justify-end overflow-hidden rounded-2xl border border-hairline bg-night p-6 shadow-card"
    >
      <img
        src={`/services/${service.id}.jpg`}
        alt=""
        width={1280}
        height={1000}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 -z-10 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-black/90 via-black/45 to-black/10" />

      <span className="font-mono text-xs tracking-[0.2em] text-white/70">{service.index}</span>
      <h3 className="mt-2 text-[1.5rem] leading-tight font-extrabold tracking-tight text-white">
        {service.title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-white/75">{service.summary}</p>

      <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-brand transition-all duration-300 group-hover:gap-3">
        Learn more
        <ArrowRight size={16} />
      </span>
    </Link>
  );
}
