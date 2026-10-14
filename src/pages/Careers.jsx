import { ArrowRight, ArrowUpRight, MapPin, Briefcase } from "lucide-react";
import {
  Container,
  Section,
  PageHero,
  SectionHeading,
} from "../components/ui/Primitives";
import Reveal from "../components/ui/Reveal";
import Button from "../components/ui/Button";
import { JOBS, PERKS, HIRING_STEPS, COMPANY } from "../content/site";
import { spotlight } from "../lib/spotlight";

export default function Careers() {
  return (
    <>
      <PageHero
        crumb="Careers"
        title={
          <>
            Build systems that <span className="hl">outlive the hype</span>
          </>
        }
        lead="Small team, real production traffic, and no layer of management between you and the decision."
      >
        <Button href="#roles" size="lg">
          See open roles ({JOBS.length})
          <ArrowRight size={18} />
        </Button>
      </PageHero>

      {/* Roles */}
      <Section tone="light" id="roles" className="scroll-mt-28">
        <Container size="narrow">
          <SectionHeading
            align="left"
            eyebrow="Open positions"
            title={
              <>
                Where we <span className="hl">need help</span>
              </>
            }
          />

          <ul className="mt-12 space-y-4">
            {JOBS.map((job, i) => (
              <Reveal key={job.title} as="li" delay={i * 0.06}>
                <JobRow {...job} />
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>

      {/* Perks */}
      <Section tone="mist">
        <Container>
          <SectionHeading
            eyebrow="Why join"
            title={
              <>
                What you <span className="hl">actually get</span>
              </>
            }
          />

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {PERKS.map((perk, i) => (
              <Reveal key={perk.title} delay={i * 0.08} className="h-full">
                <div
                  {...spotlight}
                  className="spotlight h-full rounded-2xl border border-hairline bg-surface p-8 shadow-card"
                >
                  <span className="text-sm font-extrabold text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-h3 mt-4">{perk.title}</h3>
                  <p className="mt-3 text-[0.9375rem] leading-relaxed">{perk.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* Hiring process */}
      <Section tone="light">
        <Container>
          <SectionHeading
            eyebrow="Hiring process"
            title={
              <>
                Four steps, <span className="hl">two weeks</span>
              </>
            }
            lead="No take-home that eats your weekend, and no eight-round gauntlet."
          />

          <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {HIRING_STEPS.map((s, i) => (
              <li key={s.step}>
                <Reveal delay={i * 0.07}>
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-node text-sm font-extrabold text-brand">
                    {i + 1}
                  </span>
                  <h3 className="text-h3 mt-5">{s.step}</h3>
                  <p className="mt-2.5 text-[0.9375rem] leading-relaxed">{s.desc}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      {/* Open application */}
      <Section tone="mist">
        <Container size="narrow" className="text-center">
          <Reveal>
            <h2 className="text-h1">Nothing fits?</h2>
            <p className="text-lead mx-auto mt-5 max-w-md">
              Send us what you&rsquo;ve built and what you want to build next. We
              read every one.
            </p>
            <Button
              href={`mailto:${COMPANY.email}?subject=Open application`}
              size="lg"
              className="mt-9"
            >
              Send an open application
              <ArrowUpRight size={18} />
            </Button>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}

function JobRow({ title, stack, location, type }) {
  return (
    <a
      href={`mailto:${COMPANY.email}?subject=${encodeURIComponent(`Application: ${title}`)}`}
      className="group flex flex-col gap-5 rounded-2xl border border-hairline bg-surface p-6 shadow-card transition duration-300 hover:-translate-y-1 hover:border-heading/30 hover:shadow-lift sm:flex-row sm:items-center sm:justify-between sm:p-7"
    >
      <div className="min-w-0">
        <h3 className="text-h3">{title}</h3>
        <p className="mt-2 font-mono text-xs text-subtle">{stack}</p>
      </div>

      <div className="flex shrink-0 flex-wrap items-center gap-x-6 gap-y-3 text-sm text-copy">
        <span className="inline-flex items-center gap-1.5">
          <MapPin size={15} className="text-accent" />
          {location}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Briefcase size={15} className="text-accent" />
          {type}
        </span>
        <span className="inline-flex items-center gap-1.5 font-bold text-heading">
          Apply
          <ArrowUpRight
            size={16}
            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </span>
      </div>
    </a>
  );
}
