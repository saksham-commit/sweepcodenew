import { COMPANY, PROJECTS } from "../content/site";

/**
 * What each page calls itself in the browser tab, in search results and in
 * link previews. The home page keeps the full brand line (the same one
 * index.html ships with); every other page is "<Page> | SweepCode".
 */

const BRAND = COMPANY.name;

export const DEFAULT_META = {
  title: `${BRAND} — AI-Native Software, Engineered to Scale`,
  description:
    "SweepCode designs and ships AI-powered platforms, cloud infrastructure, and secure systems for startups and enterprises. From blueprint to production in weeks.",
};

/* Descriptions reuse each page's own lead text, so the two never disagree. */
const PAGES = {
  "/services": {
    title: "Services",
    description:
      "Five disciplines that ship together — AI & automation, cloud engineering, cybersecurity, data & analytics and product engineering. Take one, or take the team that connects all of them.",
  },
  "/projects": {
    title: "Work",
    description:
      "Web platforms, mobile apps, AI products and a Chrome extension SweepCode has shipped — live in the world.",
  },
  "/about": {
    title: "About",
    description:
      "SweepCode is an engineering studio building AI-native platforms, cloud infrastructure, and secure systems for companies that can’t afford to get the foundations wrong.",
  },
  "/blog": {
    title: "Blog",
    description:
      "What we learned shipping AI, cloud, and security systems — including the parts that didn’t work.",
  },
  "/careers": {
    title: "Careers",
    description:
      "Small team, real production traffic, and no layer of management between you and the decision.",
  },
  "/contact": {
    title: "Contact",
    description:
      "Tell us what you’re trying to build. A scope, a timeline, and a number — back to you within two working days.",
  },
  "/privacy": {
    title: "Privacy Policy",
    description: `How ${BRAND} collects, uses and protects personal information on this website.`,
  },
  "/terms": {
    title: "Terms of Service",
    description: `The terms for using the ${BRAND} website.`,
  },
};

export function metaFor(pathname) {
  const path = pathname.replace(/\/+$/, "") || "/";

  if (path === "/") return DEFAULT_META;

  const page = PAGES[path];
  if (page) return { title: `${page.title} | ${BRAND}`, description: page.description };

  if (path.startsWith("/projects/")) {
    const project = PROJECTS.find((p) => p.id === path.slice("/projects/".length));

    if (project) {
      return {
        title: `${project.title} | ${BRAND}`,
        description:
          project.summary ??
          `${project.title}. See what ${BRAND} built, and where to find it live.`,
      };
    }
  }

  return { title: `Page not found | ${BRAND}`, description: DEFAULT_META.description };
}
