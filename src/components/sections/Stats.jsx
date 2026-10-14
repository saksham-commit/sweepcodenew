import Reveal from "../ui/Reveal";
import { Container, Counter, Section } from "../ui/Primitives";
import { STAT_ICONS } from "../../lib/icons";
import { spotlight } from "../../lib/spotlight";
import { STATS } from "../../content/site";

/**
 * The numbers, as four cards on a quiet band. The brand colour is kept to
 * details — the icon chip, the unit after each number, a line that draws in
 * under the card on hover — rather than flooding the background with it.
 *
 * Two columns until `xl`, so the widest figure (99.98%) never gets squeezed.
 */
export default function Stats({ tone = "deep" }) {
  return (
    <Section tone={tone} spacing="tight">
      <Container size="wide">
        <Reveal className="flex items-center gap-5">
          <p className="text-label whitespace-nowrap">
            SweepCode in numbers
          </p>
          <span aria-hidden="true" className="h-px flex-1 bg-hairline" />
        </Reveal>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
          {STATS.map((stat, i) => {
            const Icon = STAT_ICONS[stat.icon];

            return (
              <Reveal key={stat.label} delay={i * 0.07} className="h-full">
                <div
                  {...spotlight}
                  className="spotlight group relative flex h-full flex-col overflow-hidden rounded-2xl border border-hairline bg-surface p-5 shadow-card transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-lift sm:p-8"
                >
                  {/* Ripple motif, the same one the closing banner uses */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-16 -bottom-16 h-44 w-44 rounded-full border border-hairline transition-colors duration-500 group-hover:border-accent/40"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-7 -bottom-7 h-24 w-24 rounded-full border border-hairline transition-colors duration-500 group-hover:border-accent/40"
                  />

                  <div className="flex items-center justify-between">
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-accent-soft text-accent sm:h-11 sm:w-11">
                      <Icon size={19} strokeWidth={1.8} />
                    </span>
                    <span className="text-label">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <p className="mt-9 text-[clamp(1.875rem,1rem+2.6vw,3.5rem)] leading-none font-extrabold tracking-tight text-heading sm:mt-14">
                    <Counter
                      value={stat.value}
                      prefix={stat.prefix}
                      suffix={stat.suffix}
                      decimals={stat.decimals}
                      suffixClassName="text-accent"
                    />
                  </p>

                  <p className="mt-3 text-sm font-semibold text-copy sm:text-[0.9375rem]">
                    {stat.label}
                  </p>

                  {/* Draws in from the left under the card on hover */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-brand transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                  />
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
