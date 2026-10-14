import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Calendar, Clock } from "lucide-react";
import { Container, Section, PageHero } from "../components/ui/Primitives";
import Reveal from "../components/ui/Reveal";
import CTA from "../components/sections/CTA";
import { POSTS } from "../content/site";
import { EASE, useReducedMotion } from "../lib/motion";

const ALL = "All";

export default function Blog() {
  const [category, setCategory] = useState(ALL);
  const reduced = useReducedMotion();
  const [featured, ...rest] = POSTS;

  const categories = useMemo(
    () => [ALL, ...new Set(POSTS.map((p) => p.category))],
    [],
  );

  const visible = useMemo(
    () =>
      category === ALL ? rest : rest.filter((p) => p.category === category),
    [category, rest],
  );

  return (
    <>
      <PageHero
        crumb="Blog"
        title={
          <>
            Notes from <span className="hl">production</span>
          </>
        }
        lead="What we learned shipping AI, cloud, and security systems — including the parts that didn’t work."
      />

      {/* Featured */}
      <Section tone="light" spacing="flush" className="pt-14 sm:pt-20">
        <Container>
          <Reveal>
            <article className="grid overflow-hidden rounded-2xl border border-hairline bg-surface shadow-card lg:grid-cols-2">
              <img
                src={featured.image}
                alt=""
                width={1400}
                height={875}
                className="aspect-[16/10] w-full object-cover lg:aspect-auto lg:h-full lg:min-h-[22rem]"
              />

              <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-brand px-3 py-1 text-xs font-extrabold text-night">
                    Featured
                  </span>
                  <span className="text-xs font-bold tracking-wider text-accent uppercase">
                    {featured.category}
                  </span>
                </div>

                <h2 className="mt-5 text-[clamp(1.5rem,1.15rem+1.2vw,2.125rem)] leading-[1.15]">
                  {featured.title}
                </h2>
                <p className="mt-4 leading-relaxed">{featured.desc}</p>

                <p className="mt-7 flex flex-wrap items-center gap-5 text-sm text-subtle">
                  <Meta post={featured} />
                </p>
              </div>
            </article>
          </Reveal>
        </Container>
      </Section>

      <Section tone="light" spacing="flush" className="pt-14 pb-20 sm:pt-16 sm:pb-24" id="latest">
        <Container>
          <div className="flex flex-wrap items-center justify-between gap-5">
            <h2 className="text-h3">Latest articles</h2>

            <div role="group" aria-label="Filter articles" className="flex flex-wrap gap-2">
              {categories.map((c) => {
                const active = category === c;

                return (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCategory(c)}
                    aria-pressed={active}
                    className={`rounded-full border px-4 py-1.5 text-sm font-bold transition-colors ${
                      active
                        ? "border-heading bg-heading text-canvas"
                        : "border-hairline bg-surface text-copy hover:border-heading/40 hover:text-heading"
                    }`}
                  >
                    {c}
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div
            key={category}
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {visible.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </motion.div>

          {visible.length === 0 && (
            <p className="py-20 text-center text-subtle">
              No articles in {category} yet.
            </p>
          )}
        </Container>
      </Section>

      <CTA />
    </>
  );
}

function Meta({ post }) {
  return (
    <>
      <span className="inline-flex items-center gap-1.5">
        <Calendar size={14} />
        {post.date}
      </span>
      <span className="inline-flex items-center gap-1.5">
        <Clock size={14} />
        {post.readTime} read
      </span>
    </>
  );
}

function PostCard({ post }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-hairline bg-surface shadow-card">
      <img
        src={post.image}
        alt=""
        width={1400}
        height={875}
        loading="lazy"
        decoding="async"
        className="aspect-[16/10] w-full object-cover"
      />

      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-bold tracking-wider text-accent uppercase">
          {post.category}
        </p>

        <h3 className="text-h3 mt-3">{post.title}</h3>

        <p className="mt-3 line-clamp-3 text-[0.9375rem] leading-relaxed">
          {post.desc}
        </p>

        <p className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-1 pt-6 text-[0.8125rem] text-subtle">
          <Meta post={post} />
        </p>
      </div>
    </article>
  );
}
