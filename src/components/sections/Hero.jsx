import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import Button from "../ui/Button";
import Magnetic from "../ui/Magnetic";
import HeroParticles from "./HeroParticles";
import { Container } from "../ui/Primitives";
import { EASE, useReducedMotion } from "../../lib/motion";
import { useIntro } from "../../lib/intro";

const PROOF = [
  "Free project estimate",
  "You own 100% of the code",
  "Weekly progress demos",
];

const WORDS = ["web apps", "mobile apps", "AI products", "SaaS platforms"];

/**
 * The headline sits above the middle of the hero and the buttons below it, with
 * a clear band between them. The SWEEPCODE lettering that the opening sequence
 * leaves behind as background is drawn in that band (HeroParticles), so the
 * whole word stays visible and nothing covers it.
 */
export default function Hero() {
  const reduced = useReducedMotion();
  const { ready } = useIntro();

  /* The copy waits for the opening sequence to hand over before it animates in. */
  const rise = (delay) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 22 },
          animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 },
          transition: { duration: 0.7, delay, ease: EASE },
        };

  return (
    <section
      data-hero
      className="tone-deep relative flex min-h-svh flex-col overflow-hidden bg-canvas"
    >
      <HeroBackdrop />
      <HeroParticles />

      {/* Above the lettering: who we are */}
      <Container
        size="wide"
        className="relative z-10 flex flex-1 flex-col items-center justify-end pt-32 text-center sm:pt-36 lg:pt-40"
      >
        <motion.span
          {...rise(0)}
          className="inline-flex items-center gap-2.5 rounded-full border border-hairline bg-heading/5 px-4 py-1.5 text-[0.8125rem] font-semibold text-heading"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-70" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
          </span>
          Software · AI · Cloud — Lucknow, India
        </motion.span>

        <motion.h1 {...rise(0.08)} className="text-display mt-7 max-w-5xl">
          {/* The rotating word is decorative; assistive tech gets the full line. */}
          <span className="sr-only">
            We build web apps, mobile apps, AI products and SaaS platforms that
            scale.
          </span>
          <span aria-hidden="true">
            {/* The word changes width as it swaps; `layout="position"` lets the
                line glide back to centre instead of jumping. */}
            <motion.span layout="position" className="inline-block">
              We build <RotatingWord />
            </motion.span>
            <span className="block">that scale.</span>
          </span>
        </motion.h1>
      </Container>

      {/* The SWEEPCODE lettering is drawn here, centred on this slot. */}
      <div
        data-hero-word
        aria-hidden="true"
        className="h-64 shrink-0 md:h-56 lg:h-60"
      />

      {/* Below the lettering: what we do, and what to do next */}
      <Container
        size="wide"
        className="relative z-10 flex flex-1 flex-col items-center justify-start pb-16 text-center sm:pb-20"
      >
        <motion.p {...rise(0.16)} className="text-lead max-w-2xl">
          SweepCode is a full-service software development company. We design,
          build and maintain web platforms, mobile apps and AI products for
          startups and growing businesses around the world.
        </motion.p>

        <motion.div
          {...rise(0.24)}
          className="mt-9 flex flex-wrap items-center justify-center gap-3"
        >
          <Magnetic>
            <Button to="/contact" size="lg">
              Get a free quote
              <ArrowRight size={18} />
            </Button>
          </Magnetic>
          <Magnetic>
            <Button to="/projects" variant="secondary" size="lg">
              View our work
            </Button>
          </Magnetic>
        </motion.div>

        <motion.ul
          {...rise(0.32)}
          className="mt-8 flex flex-wrap justify-center gap-x-7 gap-y-3"
        >
          {PROOF.map((item) => (
            <li
              key={item}
              className="flex items-center gap-2 text-sm font-semibold text-heading"
            >
              <span className="grid h-5 w-5 place-items-center rounded-full bg-brand text-night">
                <Check size={12} strokeWidth={3} />
              </span>
              {item}
            </li>
          ))}
        </motion.ul>
      </Container>
    </section>
  );
}

/* ── Backdrop: two slow-drifting lime glows on the plain band ────────────── */

function HeroBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="animate-glow-a absolute -top-40 -right-32 h-[34rem] w-[34rem] rounded-full bg-brand/15 blur-3xl" />
      <div className="animate-glow-b absolute -bottom-48 -left-24 h-[28rem] w-[28rem] rounded-full bg-brand/8 blur-3xl" />
    </div>
  );
}

/* ── Headline word that swaps every couple of seconds ─────────────────────── */

function RotatingWord() {
  const reduced = useReducedMotion();
  const [i, setI] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => setI((n) => (n + 1) % WORDS.length), 2600);
    return () => clearInterval(id);
  }, [reduced]);

  return (
    <span className="relative -my-[0.06em] inline-block overflow-hidden py-[0.06em] align-bottom">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={WORDS[i]}
          className="hl inline-block whitespace-nowrap"
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          {WORDS[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
