import { ArrowRight, ArrowUpRight, Calendar, Mail, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import Reveal from "../ui/Reveal";
import Button from "../ui/Button";
import Magnetic from "../ui/Magnetic";
import { Container, Section } from "../ui/Primitives";
import { COMPANY } from "../../content/site";

/* The same three steps the contact page promises. */
const STEPS = [
  { title: "Tell us the idea", note: "Rough is fine." },
  { title: "A scoping call", note: "30 minutes to pressure-test it." },
  { title: "A written proposal", note: "Scope, timeline and a price." },
];

/**
 * Closing call to action. One large rounded panel in the page's own colours —
 * the brand colour only shows in small places (the button, the status dot, the
 * icon chips, the step numbers). On the left, the ask; on the right, three
 * ways to reach us as oval rows; underneath, what happens after you do.
 */
export default function CTA() {
  const channels = [
    {
      icon: Mail,
      label: "Email us",
      value: COMPANY.email,
      href: `mailto:${COMPANY.email}`,
    },
    {
      icon: Phone,
      label: "Call us",
      value: COMPANY.phone,
      href: `tel:${COMPANY.phone.replace(/\s/g, "")}`,
    },
    {
      icon: Calendar,
      label: "Book a scoping call",
      value: "Pick a time that suits you",
      /* A real scheduling link when COMPANY.bookingUrl is set; the contact page until then. */
      ...(COMPANY.bookingUrl ? { href: COMPANY.bookingUrl, external: true } : { to: "/contact" }),
    },
  ];

  return (
    <Section tone="deep" spacing="flush" className="pt-14 sm:pt-16">
      <Container size="wide">
        <Reveal>
          <div className="overflow-hidden rounded-[2rem] border border-hairline bg-surface shadow-card sm:rounded-[3rem]">
            <div className="grid gap-12 p-7 sm:p-12 lg:grid-cols-[1.3fr_1fr] lg:items-center lg:gap-16 lg:p-16">
              {/* The ask */}
              <div>
                <span className="inline-flex items-center gap-2.5 rounded-full border border-hairline px-4 py-2 font-mono text-[10px] tracking-[0.12em] text-copy uppercase">
                  <i className="h-[7px] w-[7px] rounded-full bg-brand shadow-[0_0_0_5px_rgb(198_251_50/0.1),0_0_18px_rgb(198_251_50/0.5)]" />
                  Open for new projects
                </span>

                <h2 className="text-h1 mt-7 max-w-2xl">
                  Have an idea? Let&rsquo;s turn it into a{" "}
                  <span className="hl">working product</span>.
                </h2>

                <p className="mt-5 max-w-xl text-lg leading-relaxed">
                  Share it even if it&rsquo;s rough. A person reads every
                  enquiry — not a queue — and replies within two working days.
                </p>

                <Magnetic className="mt-9 block w-full sm:inline-block sm:w-auto">
                  <Button to="/contact" size="lg" className="w-full sm:w-auto">
                    Tell us your idea
                    <ArrowRight size={18} />
                  </Button>
                </Magnetic>
              </div>

              {/* Ways to reach us */}
              <ul className="flex flex-col gap-3">
                {channels.map(({ icon: Icon, label, value, href, to, external }) => {
                  const cls =
                    "group flex items-center gap-4 rounded-full border border-hairline bg-canvas/60 p-2 pr-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:bg-canvas";

                  const inner = (
                    <>
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-accent-soft text-accent sm:h-14 sm:w-14">
                        <Icon size={20} strokeWidth={1.8} />
                      </span>

                      <span className="min-w-0">
                        <span className="block text-xs text-subtle">{label}</span>
                        <span className="block truncate text-[0.9375rem] font-bold text-heading">
                          {value}
                        </span>
                      </span>

                      <ArrowUpRight
                        size={18}
                        className="ml-auto shrink-0 text-subtle transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                      />
                    </>
                  );

                  return (
                    <li key={label}>
                      {to ? (
                        <Link to={to} className={cls}>
                          {inner}
                        </Link>
                      ) : (
                        <a
                          href={href}
                          className={cls}
                          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        >
                          {inner}
                        </a>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* What happens next */}
            <ol className="grid border-t border-hairline sm:grid-cols-3 sm:divide-x sm:divide-hairline">
              {STEPS.map((step, i) => (
                <li
                  key={step.title}
                  className="flex items-baseline gap-4 border-b border-hairline px-7 py-5 last:border-b-0 sm:border-b-0 sm:px-10 sm:py-7 lg:px-16"
                >
                  <span className="font-mono text-xs tracking-[0.18em] text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="text-[0.9375rem]">
                    <span className="font-bold text-heading">{step.title}</span>
                    <span className="block text-subtle">{step.note}</span>
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
