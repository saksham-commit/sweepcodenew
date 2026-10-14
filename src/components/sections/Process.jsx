import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import Reveal from "../ui/Reveal";
import { Container, Section, SectionHeading } from "../ui/Primitives";
import { useReducedMotion } from "../../lib/motion";
import { PROCESS } from "../../content/site";

/**
 * Five-step timeline. As the section scrolls through the viewport the
 * connector line draws from step to step and each numbered node fills lime the
 * moment the line reaches it. On mobile it's a plain stack (the line is hidden,
 * the nodes still light up in order).
 */
export default function Process({ tone = "light" }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 85%", "end 50%"],
  });

  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 26, restDelta: 0.001 });
  const done = useMotionValue(1);

  /* Reduced motion: show the finished state instead of scrubbing. */
  const progress = reduced ? done : smooth;
  const last = PROCESS.length - 1;

  return (
    <Section tone={tone} id="process">
      <Container>
        <SectionHeading
          eyebrow="How we work"
          title={
            <>
              From first call to <span className="hl">production</span>
            </>
          }
          lead="Five phases, fixed checkpoints, and something running you can click on inside the first month."
        />

        <ol ref={ref} className="relative mt-16 grid gap-12 md:grid-cols-5 md:gap-6">
          {/* Connector: a faint track with a lime line drawn over it */}
          <div
            aria-hidden="true"
            className="absolute top-[calc(1.5rem-1px)] right-[calc(20%-1.5rem)] left-6 hidden h-0.5 rounded-full bg-hairline md:block"
          >
            <motion.div
              className="h-full origin-left bg-brand-600"
              style={{ scaleX: progress }}
            />
          </div>

          {PROCESS.map((phase, i) => (
            <li key={phase.step} className="relative">
              <Reveal delay={i * 0.07}>
                <Node label={phase.step} at={i / last} progress={progress} />

                <h3 className="text-h3 mt-6">{phase.title}</h3>
                <p className="mt-2.5 text-[0.9375rem] leading-relaxed">
                  {phase.desc}
                </p>

                <span className="mt-4 inline-block rounded-full bg-accent-soft px-3 py-1 text-xs font-bold text-accent">
                  {phase.duration}
                </span>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}

/* Numbered node: a dark disc with a lime digit, filling lime (digit turns
   dark) once the connector line has reached it. The unlit colour comes from
   the theme (`bg-node`), so the lime fill is a separate layer fading in over
   it — a CSS variable can't be tweened directly. */
function Node({ label, at, progress }) {
  /* Always a distinct range, even for the first node at 0 — progress never
     goes negative, so that one simply starts out already lit. */
  const from = at - 0.06;

  const fill = useTransform(progress, [from, at], [0, 1]);
  const color = useTransform(progress, [from, at], ["#c6fb32", "#090c11"]);

  return (
    <span className="relative z-10 grid h-12 w-12 place-items-center rounded-full bg-node text-sm font-extrabold ring-8 ring-canvas">
      <motion.span
        aria-hidden="true"
        className="absolute inset-0 rounded-full bg-brand"
        style={{ opacity: fill }}
      />
      <motion.span className="relative" style={{ color }}>
        {label}
      </motion.span>
    </span>
  );
}
