import { ArrowLeft } from "lucide-react";
import { Container, Section } from "../components/ui/Primitives";
import Button from "../components/ui/Button";

export default function NotFound() {
  return (
    <Section tone="light" spacing="flush" className="grid min-h-[70vh] place-items-center pt-36 pb-24">
      <Container size="narrow" className="text-center">
        <p
          aria-hidden="true"
          className="text-[clamp(6rem,24vw,13rem)] leading-none font-extrabold tracking-tighter text-transparent [-webkit-text-stroke:2px_var(--c-accent)]"
        >
          404
        </p>

        <h1 className="text-h2 mt-4">This page doesn&rsquo;t exist</h1>
        <p className="text-lead mx-auto mt-5 max-w-md">
          The link is broken or the page moved. Everything else is still where
          you left it.
        </p>

        <Button to="/" size="lg" className="mt-9">
          <ArrowLeft size={18} />
          Back to home
        </Button>
      </Container>
    </Section>
  );
}
