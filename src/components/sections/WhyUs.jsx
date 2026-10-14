import { ArrowRight } from "lucide-react";
import Reveal from "../ui/Reveal";
import Button from "../ui/Button";
import { Container, Section, SectionHeading, IconBadge } from "../ui/Primitives";
import { PILLAR_ICONS } from "../../lib/icons";
import { PILLARS } from "../../content/site";

/** Split layout: a sticky pitch on the left, the six reasons as a list. */
export default function WhyUs() {
  return (
    <Section tone="mist" id="why">
      <Container className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading
            align="left"
            eyebrow="Why SweepCode"
            title={
              <>
                Built the way you&rsquo;d <span className="hl">build it yourself</span>
              </>
            }
            lead="If you had the headcount, the time, and someone who’d done it four times before."
          />

          <Reveal delay={0.15} className="mt-9 flex flex-wrap gap-3">
            <Button to="/contact">
              Talk to our team
              <ArrowRight size={17} />
            </Button>
            <Button to="/about" variant="secondary">
              About us
            </Button>
          </Reveal>
        </div>

        <Reveal>
          <ul className="divide-y divide-hairline rounded-2xl border border-hairline bg-surface shadow-card">
            {PILLARS.map((pillar) => (
              <li key={pillar.title} className="flex gap-5 p-6 sm:p-7">
                <IconBadge icon={PILLAR_ICONS[pillar.icon]} />
                <div>
                  <h3 className="text-h3">{pillar.title}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </Section>
  );
}
