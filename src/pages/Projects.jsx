import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import ProjectCard from "../components/cards/ProjectCard";
import Stats from "../components/sections/Stats";
import CTA from "../components/sections/CTA";
import { Container, Section, PageHero } from "../components/ui/Primitives";
import { PROJECTS, PROJECT_FILTERS } from "../content/site";
import { EASE, useReducedMotion } from "../lib/motion";

const ALL = PROJECT_FILTERS[0];

/* Whole-word match on the category label, so "AI" can't match inside another
   word (e.g. "RETAIL") and "Extension" still finds "CHROME EXTENSION". */
const matches = (project, filter) =>
  project.category
    .toLowerCase()
    .split(/[\s·]+/)
    .includes(filter.toLowerCase());

export default function Projects() {
  const [filter, setFilter] = useState(ALL);
  const reduced = useReducedMotion();

  const counts = useMemo(
    () =>
      Object.fromEntries(
        PROJECT_FILTERS.map((f) => [
          f,
          f === ALL ? PROJECTS.length : PROJECTS.filter((p) => matches(p, f)).length,
        ]),
      ),
    [],
  );

  const visible = useMemo(
    () => (filter === ALL ? PROJECTS : PROJECTS.filter((p) => matches(p, filter))),
    [filter],
  );

  return (
    <>
      <PageHero
        crumb="Work"
        title={
          <>
            Products we&rsquo;ve <span className="hl">shipped</span>
          </>
        }
        lead="Web platforms, mobile apps, AI products and a Chrome extension — live in the world. Open any card to see the real thing."
      />

      <Section tone="mist" spacing="page">
        <Container>
          {/* The cards below are h3s; this keeps the outline h1 → h2 → h3. */}
          <h2 className="sr-only">All projects</h2>

          <div
            role="group"
            aria-label="Filter projects"
            className="flex flex-wrap gap-2"
          >
            {PROJECT_FILTERS.map((tag) => {
              const active = filter === tag;

              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setFilter(tag)}
                  aria-pressed={active}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold transition-colors ${
                    active
                      ? "border-heading bg-heading text-canvas"
                      : "border-hairline bg-surface text-copy hover:border-heading/40 hover:text-heading"
                  }`}
                >
                  {tag}
                  <span
                    className={`text-xs ${active ? "opacity-60" : "text-subtle"}`}
                  >
                    {counts[tag]}
                  </span>
                </button>
              );
            })}
          </div>

          <motion.div
            key={filter}
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {visible.map((project) => (
              <ProjectCard key={project.id} {...project} />
            ))}
          </motion.div>

          {visible.length === 0 && (
            <p className="py-20 text-center text-subtle">
              Nothing tagged &ldquo;{filter}&rdquo; yet.
            </p>
          )}
        </Container>
      </Section>

      <Stats tone="light" />
      <CTA />
    </>
  );
}
