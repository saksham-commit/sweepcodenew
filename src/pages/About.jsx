import { Link } from "react-router-dom";
import { Target, Eye, ArrowRight } from "lucide-react";
import {
  Container,
  Section,
  PageHero,
  SectionHeading,
  IconBadge,
} from "../components/ui/Primitives";
import Reveal from "../components/ui/Reveal";
import Button from "../components/ui/Button";
import Stats from "../components/sections/Stats";
import CTA from "../components/sections/CTA";
import { SERVICE_ICONS } from "../lib/icons";
import { spotlight } from "../lib/spotlight";
import { SERVICES, COMPANY } from "../content/site";

const PRINCIPLES = [
  {
    title: "Say the hard thing early",
    desc: "If the plan won’t work, you hear it in week one — not in the retro.",
  },
  {
    title: "Ship small, ship often",
    desc: "Something real in your hands every week beats a reveal every quarter.",
  },
  {
    title: "Leave it ownable",
    desc: "Docs, runbooks, and a handover that means you’re never hostage to us.",
  },
  {
    title: "Boring where it counts",
    desc: "Novelty in the product. Proven, dull technology in the foundations.",
  },
];

const MISSION_VISION = [
  {
    icon: Target,
    title: "Our mission",
    body: "Give growing companies the engineering depth normally reserved for teams five times their size — without the headcount, the ramp-up, or the politics.",
  },
  {
    icon: Eye,
    title: "Our vision",
    body: "A world where AI systems in production are held to the same standard as the databases beneath them: observable, reversible, and boring to operate.",
  },
];

export default function About() {
  return (
    <>
      <PageHero
        crumb="About"
        title={
          <>
            A small team that ships <span className="hl">like a large one</span>
          </>
        }
        lead="SweepCode is an engineering studio building AI-native platforms, cloud infrastructure, and secure systems for companies that can’t afford to get the foundations wrong."
      >
        <Button to="/contact" size="lg">
          Work with us
          <ArrowRight size={18} />
        </Button>
        <Button to="/careers" variant="secondary" size="lg">
          We&rsquo;re hiring
        </Button>
      </PageHero>

      {/* Mission / vision */}
      <Section tone="light">
        <Container>
          <div className="grid gap-6 md:grid-cols-2">
            {MISSION_VISION.map(({ icon, title, body }, i) => (
              <Reveal key={title} delay={i * 0.08} className="h-full">
                <div
                  {...spotlight}
                  className="spotlight h-full rounded-2xl border border-hairline bg-surface p-8 shadow-card sm:p-10"
                >
                  <IconBadge icon={icon} size="lg" />
                  <h2 className="text-h2 mt-7">{title}</h2>
                  <p className="text-lead mt-4">{body}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <p className="mt-10 text-center text-sm text-subtle">
            Founded {COMPANY.founded} · {COMPANY.location}
          </p>
        </Container>
      </Section>

      <Stats />

      {/* Principles */}
      <Section tone="mist">
        <Container>
          <SectionHeading
            align="left"
            eyebrow="How we operate"
            title={
              <>
                Four rules we <span className="hl">don&rsquo;t bend</span>
              </>
            }
            className="max-w-2xl"
          />

          <div className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {PRINCIPLES.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.07}>
                <div className="border-t-2 border-heading pt-6">
                  <span className="text-sm font-extrabold text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-h3 mt-3">{p.title}</h3>
                  <p className="mt-3 text-[0.9375rem] leading-relaxed">{p.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* Capabilities */}
      <Section tone="light">
        <Container>
          <SectionHeading
            eyebrow="Capabilities"
            title={
              <>
                What we <span className="hl">actually do</span>
              </>
            }
          />

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s, i) => {
              const Icon = SERVICE_ICONS[s.id];

              return (
                <Reveal key={s.id} delay={(i % 3) * 0.06}>
                  <Link
                    to={`/services#${s.id}`}
                    className="group flex items-center gap-4 rounded-2xl border border-hairline bg-surface p-5 shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-lift"
                  >
                    <IconBadge icon={Icon} />
                    <span className="flex-1 font-bold text-heading">{s.title}</span>
                    <ArrowRight
                      size={18}
                      className="text-subtle transition-all duration-300 group-hover:translate-x-1 group-hover:text-heading"
                    />
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </Section>

      <CTA />
    </>
  );
}
