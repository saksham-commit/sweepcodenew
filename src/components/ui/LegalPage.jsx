import { Link } from "react-router-dom";
import { Container, PageHero, Section } from "./Primitives";

/**
 * A long-form legal page: a title band, a sticky "on this page" list beside
 * the text, and the text itself — numbered sections of paragraphs and bullets.
 * The content lives in content/legal.js.
 */
export default function LegalPage({ doc, crumb }) {
  return (
    <>
      <PageHero crumb={crumb} title={doc.title} lead={`Last updated ${doc.updated}.`} />

      <Section tone="light" spacing="page">
        <Container className="grid gap-12 lg:grid-cols-[15rem_1fr] lg:gap-16">
          <nav aria-label="On this page" className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-label">
              On this page
            </p>

            <ol className="mt-5 space-y-2.5 text-sm">
              {doc.sections.map((s, i) => (
                <li key={s.id} className="flex gap-3">
                  <span className="font-mono text-xs text-subtle">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <Link
                    to={{ hash: `#${s.id}` }}
                    className="text-copy transition-colors hover:text-accent"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ol>
          </nav>

          <article className="max-w-3xl">
            <p className="text-lead">{doc.intro}</p>

            {doc.sections.map((s, i) => (
              <section key={s.id} id={s.id} className="mt-12 scroll-mt-28">
                <h2 className="text-h3 flex items-baseline gap-4">
                  <span className="font-mono text-sm font-medium text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {s.title}
                </h2>

                {s.paras?.map((p) => (
                  <p key={p} className="mt-4 leading-relaxed">
                    {p}
                  </p>
                ))}

                {s.list && (
                  <ul className="mt-4 space-y-2.5 pl-1">
                    {s.list.map((item) => (
                      <li key={item} className="flex gap-3 leading-relaxed">
                        <span
                          aria-hidden="true"
                          className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-brand"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </article>
        </Container>
      </Section>
    </>
  );
}
