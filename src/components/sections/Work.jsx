import { ArrowRight } from "lucide-react";
import ProjectCard from "../cards/ProjectCard";
import Reveal from "../ui/Reveal";
import Button from "../ui/Button";
import { Container, Section, SectionHeading } from "../ui/Primitives";
import { PROJECTS } from "../../content/site";

/** Six featured products on a deep band; the full set lives on /projects. */
export default function Work() {
  const featured = PROJECTS.filter((p) => p.featured);

  return (
    <Section tone="deep" id="work">
      <Container>
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            align="left"
            eyebrow="Selected work"
            title={
              <>
                Products we&rsquo;ve <span className="hl">shipped</span>
              </>
            }
            lead="Live in the world — AI products, SaaS, mobile apps and web platforms. Open any card to see the real thing."
            className="max-w-2xl"
          />

          <Reveal delay={0.15}>
            <Button to="/projects" variant="secondary">
              View all work
              <ArrowRight size={17} />
            </Button>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((project, i) => (
            <Reveal key={project.id} delay={(i % 3) * 0.07} className="h-full">
              <ProjectCard {...project} />
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
