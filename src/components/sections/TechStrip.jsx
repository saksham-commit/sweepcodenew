import {
  SiReact,
  SiTypescript,
  SiPython,
  SiDjango,
  SiPostgresql,
  SiDocker,
  SiKubernetes,
  SiTerraform,
} from "react-icons/si";
import { FaAws } from "react-icons/fa6";
import Reveal from "../ui/Reveal";
import { Container } from "../ui/Primitives";
import { useReducedMotion } from "../../lib/motion";

const TECH = [
  { name: "React", Icon: SiReact },
  { name: "TypeScript", Icon: SiTypescript },
  { name: "Python", Icon: SiPython },
  { name: "Django", Icon: SiDjango },
  { name: "PostgreSQL", Icon: SiPostgresql },
  { name: "AWS", Icon: FaAws },
  { name: "Docker", Icon: SiDocker },
  { name: "Kubernetes", Icon: SiKubernetes },
  { name: "Terraform", Icon: SiTerraform },
];

/** Stack row that continues the hero band — a slow marquee, paused on hover. */
export default function TechStrip() {
  const reduced = useReducedMotion();

  return (
    <section className="tone-deep border-t border-hairline bg-canvas py-12">
      <Reveal>
        <p className="text-center text-[0.8125rem] font-semibold tracking-wide text-subtle">
          Technologies we build with
        </p>
      </Reveal>

      {reduced ? (
        <Container size="wide">
          <TechList className="mt-8 flex-wrap justify-center gap-x-8 gap-y-6" />
        </Container>
      ) : (
        <div className="marquee mt-8 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
          {/* Two identical halves; the track slides exactly one half, then loops. */}
          <div className="marquee-track flex w-max">
            <TechList className="shrink-0 gap-14 pr-14" />
            <TechList className="shrink-0 gap-14 pr-14" hidden />
          </div>
        </div>
      )}
    </section>
  );
}

function TechList({ className = "", hidden = false }) {
  return (
    <ul className={`flex items-center ${className}`} aria-hidden={hidden || undefined}>
      {TECH.map(({ name, Icon }) => (
        <li
          key={name}
          className="flex items-center gap-2.5 text-subtle transition-colors duration-300 hover:text-heading"
        >
          <Icon size={24} aria-hidden="true" />
          <span className="text-[0.9375rem] font-bold whitespace-nowrap">{name}</span>
        </li>
      ))}
    </ul>
  );
}
