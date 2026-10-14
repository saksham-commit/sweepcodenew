import { Check, ArrowRight } from "lucide-react";
import { Container, Section, PageHero } from "../components/ui/Primitives";
import Reveal from "../components/ui/Reveal";
import Button from "../components/ui/Button";
import Process from "../components/sections/Process";
import CTA from "../components/sections/CTA";
import { SERVICE_ICONS } from "../lib/icons";
import { SERVICES } from "../content/site";

export default function Services() {
  return (
    <>
      <PageHero
        crumb="Services"
        title={
          <>
            Engineering capability, <span className="hl">on demand</span>
          </>
        }
        lead="Five disciplines that ship together. Take one, or take the team that connects all of them."
      >
        <Button to="/contact" size="lg">
          Scope a project
          <ArrowRight size={18} />
        </Button>
      </PageHero>

      <Section tone="light" spacing="flush" className="py-6 sm:py-10">
        <Container>
          {SERVICES.map((service, i) => (
            <ServiceDetail key={service.id} {...service} flip={i % 2 === 1} />
          ))}
        </Container>
      </Section>

      <Process tone="mist" />
      <CTA />
    </>
  );
}

function ServiceDetail({ id, index, title, summary, capabilities, flip }) {
  const Icon = SERVICE_ICONS[id];

  return (
    <article
      id={id}
      className="grid scroll-mt-28 items-center gap-10 border-b border-hairline py-14 last:border-b-0 sm:py-16 lg:grid-cols-2 lg:gap-20"
    >
      <Reveal className={flip ? "lg:order-2" : ""}>
        <p className="text-eyebrow">Service {index}</p>
        <h2 className="text-h2 mt-4">{title}</h2>
        <p className="text-lead mt-5">{summary}</p>

        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
          {capabilities.map((cap) => (
            <li
              key={cap}
              className="flex items-center gap-2.5 text-[0.9375rem] font-semibold text-heading"
            >
              <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand text-night">
                <Check size={12} strokeWidth={3} />
              </span>
              {cap}
            </li>
          ))}
        </ul>

        <Button to="/contact" variant="link" className="mt-9">
          Discuss this service
          <ArrowRight size={17} />
        </Button>
      </Reveal>

      <Reveal delay={0.1} className={flip ? "lg:order-1" : ""}>
        <div className="tone-dark relative grid aspect-[5/4] place-items-center overflow-hidden rounded-3xl border border-hairline bg-canvas">
          <div
            aria-hidden="true"
            className="bg-dots absolute inset-0 [mask-image:radial-gradient(circle_at_center,#000_30%,transparent_75%)]"
          />
          <span className="absolute top-6 left-7 text-sm font-extrabold tracking-widest text-accent">
            {index}
          </span>

          <div className="relative grid h-28 w-28 place-items-center rounded-3xl bg-brand text-night shadow-[0_24px_60px_-20px_rgb(198_251_50/0.55)]">
            <Icon size={52} strokeWidth={1.6} />
          </div>

          <p className="absolute bottom-6 left-7 text-lg font-extrabold text-heading">
            {title}
          </p>
        </div>
      </Reveal>
    </article>
  );
}
