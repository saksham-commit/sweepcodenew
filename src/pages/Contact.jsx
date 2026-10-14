import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Send, CircleCheck, ArrowLeft } from "lucide-react";
import { Container, Section, PageHero, IconBadge } from "../components/ui/Primitives";
import Reveal from "../components/ui/Reveal";
import Button from "../components/ui/Button";
import { COMPANY, SERVICES } from "../content/site";

const BUDGETS = ["Under $10k", "$10k – $50k", "$50k – $150k", "$150k+"];

const NEXT_STEPS = [
  "We read it properly — a person, not a queue.",
  "A 30-minute call to pressure-test the idea.",
  "A written scope with assumptions and a price.",
];

export default function Contact() {
  return (
    <>
      <PageHero
        crumb="Contact"
        title={
          <>
            Tell us what you&rsquo;re <span className="hl">trying to build</span>
          </>
        }
        lead="A scope, a timeline, and a number — back to you within two working days."
      />

      <Section tone="mist" spacing="page">
        <Container size="wide">
          <div className="grid gap-8 lg:grid-cols-[1fr_1.5fr] lg:gap-10">
            <div className="space-y-4">
              <ContactCard
                icon={Mail}
                label="Email"
                value={COMPANY.email}
                href={`mailto:${COMPANY.email}`}
              />
              <ContactCard
                icon={Phone}
                label="Phone"
                value={COMPANY.phone}
                href={`tel:${COMPANY.phone.replace(/\s/g, "")}`}
              />
              <ContactCard icon={MapPin} label="Studio" value={COMPANY.location} />

              <Reveal delay={0.1}>
                <div className="tone-dark rounded-2xl border border-hairline bg-canvas p-7 text-copy">
                  <p className="text-eyebrow">What happens next</p>
                  <ol className="mt-5 space-y-4">
                    {NEXT_STEPS.map((step, i) => (
                      <li key={step} className="flex gap-4 text-[0.9375rem]">
                        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand text-xs font-extrabold text-night">
                          {i + 1}
                        </span>
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.05}>
              <ContactForm />
            </Reveal>
          </div>
        </Container>
      </Section>
    </>
  );
}

function ContactCard({ icon, label, value, href }) {
  const body = (
    <div className="flex items-center gap-4 rounded-2xl border border-hairline bg-surface p-5 shadow-card transition duration-300 hover:shadow-lift">
      <IconBadge icon={icon} />
      <span className="min-w-0">
        <span className="block text-xs font-bold tracking-wider text-subtle uppercase">
          {label}
        </span>
        <span className="block truncate font-bold text-heading">{value}</span>
      </span>
    </div>
  );

  return href ? (
    <a href={href} className="block">
      {body}
    </a>
  ) : (
    body
  );
}

function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    service: SERVICES[0].title,
    budget: BUDGETS[1],
    message: "",
  });
  const [sent, setSent] = useState(false);

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  /* No backend yet — this validates and acknowledges locally. Point it at an
     endpoint (or a form service) to actually deliver the enquiry. */
  const onSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  if (sent) {
    return (
      <div className="grid min-h-[30rem] place-items-center rounded-2xl border border-hairline bg-surface p-10 text-center shadow-card">
        <div>
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-brand text-night">
            <CircleCheck size={34} strokeWidth={2} />
          </span>

          <h2 className="text-h2 mt-7">Message received</h2>
          <p className="text-lead mx-auto mt-4 max-w-sm">
            Thanks {form.name.split(" ")[0] || "for reaching out"} — we&rsquo;ll
            reply to {form.email} within two working days.
          </p>

          <button
            type="button"
            onClick={() => setSent(false)}
            className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-heading hover:text-accent"
          >
            <ArrowLeft size={16} />
            Send another
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-2xl border border-hairline bg-surface p-7 shadow-card sm:p-10"
    >
      <h2 className="text-h3">Project enquiry</h2>

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <Field label="Your name" required>
          <input
            required
            value={form.name}
            onChange={set("name")}
            placeholder="Ada Lovelace"
            autoComplete="name"
            className={FIELD}
          />
        </Field>

        <Field label="Work email" required>
          <input
            required
            type="email"
            value={form.email}
            onChange={set("email")}
            placeholder="ada@company.com"
            autoComplete="email"
            className={FIELD}
          />
        </Field>

        <Field label="Company">
          <input
            value={form.company}
            onChange={set("company")}
            placeholder="Optional"
            autoComplete="organization"
            className={FIELD}
          />
        </Field>

        <Field label="What do you need?">
          <select value={form.service} onChange={set("service")} className={FIELD}>
            {SERVICES.map((s) => (
              <option key={s.id}>{s.title}</option>
            ))}
          </select>
        </Field>
      </div>

      <fieldset className="mt-6">
        <legend className="mb-2.5 text-sm font-bold text-heading">Budget range</legend>
        <div className="flex flex-wrap gap-2">
          {BUDGETS.map((b) => {
            const active = form.budget === b;

            return (
              <button
                key={b}
                type="button"
                aria-pressed={active}
                onClick={() => setForm({ ...form, budget: b })}
                className={`rounded-full border px-4 py-2 text-sm font-bold transition-colors ${
                  active
                    ? "border-heading bg-heading text-canvas"
                    : "border-hairline text-copy hover:border-heading/40 hover:text-heading"
                }`}
              >
                {b}
              </button>
            );
          })}
        </div>
      </fieldset>

      <Field label="Project details" required className="mt-6">
        <textarea
          required
          rows={5}
          value={form.message}
          onChange={set("message")}
          placeholder="What are you building, what’s blocking it, and when does it need to be live?"
          className={AREA}
        />
      </Field>

      <Button type="submit" size="lg" className="mt-8 w-full">
        <Send size={17} />
        Send enquiry
      </Button>

      <p className="mt-4 text-center text-xs text-subtle">
        We reply to every enquiry. No sequences, no drip campaigns. See our{" "}
        <Link to="/privacy" className="underline underline-offset-2 hover:text-accent">
          Privacy Policy
        </Link>
        .
      </p>
    </form>
  );
}

const INPUT =
  "w-full border border-hairline bg-field px-5 text-[0.9375rem] text-heading " +
  "placeholder:text-subtle outline-none transition " +
  "focus:border-accent focus:ring-4 focus:ring-brand/30";

/* One-line fields are ovals like every button; the message box is a softer
   rounded rectangle, since an oval would clip what you type. */
const FIELD = `${INPUT} h-12 rounded-full`;
const AREA = `${INPUT} rounded-3xl py-4 resize-y`;

function Field({ label, children, required, className = "" }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-2 block text-sm font-bold text-heading">
        {label}
        {required && <span className="ml-1 text-accent">*</span>}
      </span>
      {children}
    </label>
  );
}
