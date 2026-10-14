import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

/**
 * Portfolio card: a screenshot (or the store icon) on top, the category, the
 * product line and a way in below. The whole card opens that project's page
 * (/projects/<id>), which carries the link out to the live product. Colours
 * come from the semantic tokens, so it sits on a light or a dark band alike.
 */
export default function ProjectCard({
  id,
  name,
  title,
  category,
  year,
  url,
  image,
  imageKind,
  tint = "#8b95a6",
}) {
  const live = Boolean(url);

  return (
    <Link
      to={`/projects/${id}`}
      aria-label={`${title} — view case study`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-hairline bg-surface shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-lift"
    >
      <Media
        name={name}
        image={image}
        imageKind={imageKind}
        tint={tint}
        soon={!live}
      />

      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-bold tracking-wider text-accent uppercase">
          {category}
        </p>

        <h3 className="text-h3 mt-2.5">{title}</h3>

        <div className="mt-auto flex items-center justify-between gap-4 pt-6 text-sm">
          <span className="text-subtle">{year}</span>

          <span className="inline-flex items-center gap-1.5 font-bold text-heading transition-colors group-hover:text-accent">
            {live ? "View case study" : "Coming soon"}
            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </span>
        </div>
      </div>
    </Link>
  );
}

function Media({ name, image, imageKind, tint, soon }) {
  const frame = "relative aspect-[8/5] overflow-hidden border-b border-hairline";

  /* Full-page website screenshot. At rest the frame shows the top of the
     page; on hover the whole image slides up so the page "scrolls" past.
     `100cqh` is the frame's height (it's a size container), so the distance
     is exactly image-height minus frame-height. `min(0px, …)` stops images
     shorter than the frame from sliding the wrong way. */
  if (image && imageKind === "screen") {
    return (
      <div className={`${frame} bg-canvas [container-type:size]`}>
        <img
          src={image}
          alt={`Screenshot of the ${name} website`}
          width={800}
          loading="lazy"
          decoding="async"
          className="block h-auto w-full max-w-none transition-transform duration-[5000ms] ease-in-out group-hover:translate-y-[min(0px,calc(100cqh_-_100%))] group-focus-visible:translate-y-[min(0px,calc(100cqh_-_100%))] motion-reduce:transition-none motion-reduce:group-hover:translate-y-0"
        />
      </div>
    );
  }

  const backdrop = {
    background: `linear-gradient(135deg, ${tint}26, ${tint}66)`,
  };

  /* Store artwork: the app icon on a backdrop in the icon's own colour. */
  if (image) {
    return (
      <div className={`${frame} grid place-items-center`} style={backdrop}>
        <img
          src={image}
          alt={`${name} app icon`}
          width={112}
          height={112}
          loading="lazy"
          decoding="async"
          className="h-28 w-28 rounded-[1.6rem] shadow-[0_18px_36px_-14px_rgb(0_0_0/0.45)] transition duration-500 group-hover:scale-105"
        />
        {soon && <SoonBadge />}
      </div>
    );
  }

  /* No artwork yet: a monogram tile, so the grid never has a hole in it. */
  return (
    <div className={`${frame} grid place-items-center`} style={backdrop}>
      <span
        className="grid h-24 w-24 place-items-center rounded-[1.6rem] text-4xl font-extrabold text-white shadow-[0_18px_36px_-14px_rgb(0_0_0/0.45)]"
        style={{ background: tint }}
        aria-hidden="true"
      >
        {name.trim().charAt(0)}
      </span>
      {soon && <SoonBadge />}
    </div>
  );
}

function SoonBadge() {
  return (
    <span className="absolute top-3.5 right-3.5 rounded-full bg-night px-3 py-1 text-[0.6875rem] font-bold tracking-wide text-brand uppercase">
      Coming soon
    </span>
  );
}
