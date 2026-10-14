import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, ArrowRight } from "lucide-react";
import Reveal from "../ui/Reveal";
import Button from "../ui/Button";
import { Container, Section, SectionHeading } from "../ui/Primitives";
import { EASE } from "../../lib/motion";
import { FAQS } from "../../content/site";

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <Section tone="mist" id="faq">
      <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading
            align="left"
            eyebrow="FAQ"
            title={
              <>
                Questions people ask <span className="hl">before signing</span>
              </>
            }
            lead="Still have one we haven’t covered? Ask us directly — a person replies, not a bot."
          />

          <Reveal delay={0.15} className="mt-8">
            <Button to="/contact" variant="secondary">
              Ask a question
              <ArrowRight size={17} />
            </Button>
          </Reveal>
        </div>

        <Reveal>
          <div className="divide-y divide-hairline rounded-2xl border border-hairline bg-surface shadow-card">
            {FAQS.map((item, i) => (
              <FaqRow
                key={item.q}
                {...item}
                isOpen={open === i}
                onToggle={() => setOpen(open === i ? -1 : i)}
              />
            ))}
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}

function FaqRow({ q, a, isOpen, onToggle }) {
  return (
    <div>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left sm:px-7"
      >
        <span className="text-[1.0625rem] font-bold text-heading">{q}</span>

        <span
          className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition-all duration-300 ${
            isOpen
              ? "rotate-45 bg-brand text-night"
              : "bg-accent-soft text-accent"
          }`}
        >
          <Plus size={16} strokeWidth={2.5} />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="overflow-hidden"
          >
            <p className="px-6 pb-6 text-[0.9375rem] leading-relaxed sm:px-7">
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
