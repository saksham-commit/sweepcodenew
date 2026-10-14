import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronRight } from "lucide-react";
import ProjectCard from "../components/cards/ProjectCard";
import CTA from "../components/sections/CTA";
import Reveal from "../components/ui/Reveal";
import Button from "../components/ui/Button";
import { Container, PageHero, Section, SectionHeading } from "../components/ui/Primitives";
import NotFound from "./NotFound";
import { PROJECTS } from "../content/site";

/* "https://www.sweeptalk.in/x" → "sweeptalk.in". Store links carry an explicit
   `linkLabel`, since "apps.apple.com" says nothing about the product. */
function hostLabel(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

/**
 * One project, in its own page: the headline and the way out to the live
 * product, a large look at it, the plain facts, and — when the project's data
 * has them — the challenge, the solution, the results and the stack. Anything
 * not in the data is simply left out (see PROJECTS in content/site.js).
 */
export default function ProjectDetail() {
  const { id } = useParams();
  const index = PROJECTS.findIndex((p) => p.id === id);

  if (index < 0) return <NotFound />;

  const project = PROJECTS[index];
  const live = Boolean(project.url);
  const where = project.linkLabel ?? hostLabel(project.url);

  /* The next three in the list, wrapping round — never the project itself. */
  const more = [1, 2, 3].map((n) => PROJECTS[(index + n) % PROJECTS.length]);

  const hasStory = project.challenge || project.solution;

  return (
    <>
      <PageHero
        crumb={
          <span className="inline-flex items-center gap-1.5">
            <Link to="/projects" className="font-normal text-subtle transition-colors hover:text-heading">
              Work
            </Link>
            <ChevronRight size={14} aria-hidden="true" className="text-subtle" />
            {project.name}
          </span>
        }
        title={project.title}
        lead={project.summary}
      >
        {live ? (
          <Button href={project.url} target="_blank" rel="noopener noreferrer" size="lg">
            Visit {where}
            <ArrowUpRight size={18} />
            <span className="sr-only"> (opens in a new tab)</span>
          </Button>
        ) : (
          <span className="inline-flex h-14 items-center rounded-full border border-hairline px-7 text-base font-bold text-subtle">
            Coming soon
          </span>
        )}

        <Button to="/projects" variant="secondary" size="lg">
          <ArrowLeft size={18} />
          All work
        </Button>
      </PageHero>

      <Section tone="mist" spacing="page">
        <Container size="wide">
          <div className="grid gap-8 lg:grid-cols-[1.7fr_1fr] lg:gap-10">
            <Reveal>
              <Showcase project={project} />
            </Reveal>

            <Reveal delay={0.08} className="lg:sticky lg:top-28 lg:self-start">
              <aside
                aria-label="Project facts"
                className="rounded-3xl border border-hairline bg-surface p-7 shadow-card sm:p-8"
              >
                <dl className="divide-y divide-hairline">
                  <Fact label="Category">{project.category}</Fact>
                  <Fact label="Year">{project.year}</Fact>
                  <Fact label="Status">
                    <span className="inline-flex items-center gap-2">
                      <i
                        className={`h-2 w-2 rounded-full ${live ? "bg-brand" : "bg-subtle"}`}
                        aria-hidden="true"
                      />
                      {live ? "Live" : "In development"}
                    </span>
                  </Fact>
                  {live && (
                    <Fact label="Find it at">
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 hover:text-accent"
                      >
                        {where}
                        <ArrowUpRight size={15} />
                      </a>
                    </Fact>
                  )}
                </dl>

                <p className="mt-6 text-[0.9375rem] leading-relaxed">
                  Building something like this? Tell us about it — a scope,
                  a timeline and a price, back within two working days.
                </p>

                <Button to="/contact" className="mt-6 w-full">
                  Build something similar
                  <ArrowRight size={17} />
                </Button>
              </aside>
            </Reveal>
          </div>

          {hasStory && (
            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              {project.challenge && (
                <StoryCard title="The challenge">{project.challenge}</StoryCard>
              )}
              {project.solution && (
                <StoryCard title="What we built">{project.solution}</StoryCard>
              )}
            </div>
          )}

          {project.results?.length > 0 && (
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {project.results.map((r) => (
                <li
                  key={r.label}
                  className="rounded-2xl border border-hairline bg-surface p-7 shadow-card"
                >
                  <p className="text-[clamp(1.875rem,1.4rem+1.6vw,2.75rem)] leading-none font-extrabold tracking-tight text-accent">
                    {r.value}
                  </p>
                  <p className="mt-3 text-[0.9375rem] font-semibold text-heading">{r.label}</p>
                </li>
              ))}
            </ul>
          )}

          {project.stack?.length > 0 && (
            <div className="mt-10">
              <p className="text-label">Built with</p>
              <ul className="mt-4 flex flex-wrap gap-2.5">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-hairline bg-surface px-4 py-2 text-sm font-semibold text-heading"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Container>
      </Section>

      <Section tone="light">
        <Container>
          <SectionHeading
            align="left"
            eyebrow="More work"
            title={
              <>
                Other things we&rsquo;ve <span className="hl">shipped</span>
              </>
            }
            className="max-w-2xl"
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {more.map((p, i) => (
              <Reveal key={p.id} delay={i * 0.07} className="h-full">
                <ProjectCard {...p} />
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <CTA />
    </>
  );
}

function Fact({ label, children }) {
  return (
    <div className="py-4 first:pt-0">
      <dt className="text-label">{label}</dt>
      <dd className="mt-1.5 font-bold text-heading">{children}</dd>
    </div>
  );
}

function StoryCard({ title, children }) {
  return (
    <section className="rounded-2xl border border-hairline bg-surface p-7 shadow-card sm:p-9">
      <h2 className="text-h3">{title}</h2>
      <p className="mt-4 leading-relaxed">{children}</p>
    </section>
  );
}

/* The product itself. A website is shown inside a browser frame whose page
   scrolls on its own; a store listing is its icon on a backdrop in the icon's
   colour; with no artwork at all, a monogram. */
function Showcase({ project }) {
  const { name, image, imageKind, tint = "#8b95a6", url } = project;

  if (image && imageKind === "screen") {
    return (
      <figure className="overflow-hidden rounded-3xl border border-hairline bg-surface shadow-card">
        <div className="flex items-center gap-3 border-b border-hairline px-5 py-3.5">
          <span className="flex gap-1.5" aria-hidden="true">
            <i className="h-2.5 w-2.5 rounded-full bg-heading/15" />
            <i className="h-2.5 w-2.5 rounded-full bg-heading/15" />
            <i className="h-2.5 w-2.5 rounded-full bg-heading/15" />
          </span>
          <span className="min-w-0 flex-1 truncate rounded-full bg-heading/5 px-4 py-1 text-center text-xs text-subtle">
            {hostLabel(url) || name}
          </span>
        </div>

        {/* `data-lenis-prevent`: the page inside scrolls itself, not the site. */}
        <div
          data-lenis-prevent
          tabIndex={0}
          role="region"
          aria-label={`Scrollable screenshot of the ${name} website`}
          className="h-[26rem] overflow-y-auto overscroll-contain bg-canvas sm:h-[36rem] lg:h-[40rem]"
        >
          <img
            src={image}
            alt={`Screenshot of the ${name} website`}
            width={800}
            decoding="async"
            className="block h-auto w-full"
          />
        </div>

        <figcaption className="border-t border-hairline px-5 py-3 text-center text-xs text-subtle">
          Scroll inside the frame to browse the page.
        </figcaption>
      </figure>
    );
  }

  const backdrop = { background: `linear-gradient(135deg, ${tint}26, ${tint}66)` };

  return (
    <div
      className="grid aspect-[16/10] place-items-center overflow-hidden rounded-3xl border border-hairline shadow-card"
      style={backdrop}
    >
      {image ? (
        <img
          src={image}
          alt={`${name} app icon`}
          width={176}
          height={176}
          decoding="async"
          className="h-32 w-32 rounded-[2.2rem] shadow-[0_24px_48px_-16px_rgb(0_0_0/0.5)] sm:h-44 sm:w-44 sm:rounded-[3rem]"
        />
      ) : (
        <span
          className="grid h-32 w-32 place-items-center rounded-[2.2rem] text-6xl font-extrabold text-white shadow-[0_24px_48px_-16px_rgb(0_0_0/0.5)] sm:h-44 sm:w-44 sm:rounded-[3rem] sm:text-7xl"
          style={{ background: tint }}
          aria-hidden="true"
        >
          {name.trim().charAt(0)}
        </span>
      )}
    </div>
  );
}
