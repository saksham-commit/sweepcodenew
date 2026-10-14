/**
 * Single source of truth for site copy and data.
 *
 * Previously the home page imported the entire Projects and Blog *pages* to
 * use as sections, which is why those routes rendered twice with their own
 * full-height heroes. Sections and pages now both read from here.
 */

export const COMPANY = {
  name: "SweepCode",
  tagline: "AI-native software, engineered to scale",
  email: "info@sweepcode.com",
  phone: "+91 85272 70763",
  location: "Lucknow, India",
  founded: 2021,
  /* WhatsApp chat link — digits only, country code first. Same number as the
     phone above; change it if the business WhatsApp is a different one. */
  whatsapp: "918527270763",
  whatsappMessage: "Hi SweepCode, I'd like to talk about a project.",
  /* A scheduling link (Calendly, Cal.com, Google Calendar…) for "Book a call".
     While it’s empty, that button simply opens the contact page. */
  bookingUrl: "",
};

/* Taken from the live site (sweepcode.com). Add or remove entries freely —
   the footer shows exactly what is listed. */
export const SOCIALS = [
  { id: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/company/sweepcode" },
  { id: "instagram", label: "Instagram", url: "https://www.instagram.com/sweepcode" },
  { id: "facebook", label: "Facebook", url: "https://www.facebook.com/sweepcode" },
  { id: "twitter", label: "X (Twitter)", url: "https://www.twitter.com/sweepcode" },
];

/* Where the footer's Subscribe form POSTs `{ "email": "…" }` as JSON — a form
   or newsletter service’s URL, or your own API. While this is empty the form
   only acknowledges the visitor on screen and nothing is stored or sent. */
export const NEWSLETTER_ENDPOINT = "";

/* ── Services ───────────────────────────────────────────────────────────── */

export const SERVICES = [
  {
    id: "ai",
    index: "01",
    title: "AI & Automation",
    summary:
      "Production AI systems — not demos. Retrieval pipelines, agents, and automation that hold up under real traffic and real edge cases.",
    capabilities: [
      "LLM & agent architecture",
      "RAG and vector search",
      "Workflow automation",
      "Model evaluation & guardrails",
    ],
  },
  {
    id: "cloud",
    index: "02",
    title: "Cloud Engineering",
    summary:
      "Infrastructure that scales without a rewrite. Multi-region, containerised, and observable from day one — with cost you can actually forecast.",
    capabilities: [
      "Kubernetes & serverless",
      "Infrastructure as code",
      "CI/CD pipelines",
      "Observability & SLOs",
    ],
  },
  {
    id: "security",
    index: "03",
    title: "Cybersecurity",
    summary:
      "Security designed in, not bolted on. Threat modelling, zero-trust access, and continuous scanning across the whole delivery pipeline.",
    capabilities: [
      "Threat modelling",
      "Zero-trust identity",
      "Pen testing & audits",
      "Compliance readiness",
    ],
  },
  {
    id: "data",
    index: "04",
    title: "Data & Analytics",
    summary:
      "Warehouses, pipelines, and dashboards that answer the question a decision actually depends on — in seconds, on live data.",
    capabilities: [
      "ELT & streaming pipelines",
      "Warehouse modelling",
      "Real-time dashboards",
      "Forecasting models",
    ],
  },
  {
    id: "product",
    index: "05",
    title: "Product Engineering",
    summary:
      "Full-stack product teams that ship weekly. Design, frontend, backend, and release engineering under one roof and one roadmap.",
    capabilities: [
      "Web & mobile apps",
      "Design systems",
      "API platforms",
      "Performance engineering",
    ],
  },
];

/* ── Process ────────────────────────────────────────────────────────────── */

export const PROCESS = [
  {
    step: "01",
    title: "Discovery",
    desc: "We map your systems, constraints, and the actual bottleneck — then write down what success has to look like in numbers.",
    duration: "Week 1",
  },
  {
    step: "02",
    title: "Architecture",
    desc: "A technical blueprint you can review: data flow, service boundaries, security model, and the cost envelope it runs inside.",
    duration: "Week 1–2",
  },
  {
    step: "03",
    title: "Design",
    desc: "Interface and interaction design built on a real component system, so what gets approved is what gets shipped.",
    duration: "Week 2–3",
  },
  {
    step: "04",
    title: "Build & Ship",
    desc: "Weekly releases to a staging environment you can use. No black boxes, no month-long silences before a reveal.",
    duration: "Week 3–8",
  },
  {
    step: "05",
    title: "Scale",
    desc: "Monitoring, incident runbooks, and a handover your team can own — or an ongoing retainer if you’d rather we kept the pager.",
    duration: "Ongoing",
  },
];

/* ── Differentiators ────────────────────────────────────────────────────── */

export const PILLARS = [
  {
    title: "Secure by architecture",
    desc: "Threat modelling and least-privilege access are part of the design review, not a pre-launch scramble.",
    icon: "shield",
  },
  {
    title: "AI where it earns its place",
    desc: "We ship models when they beat the deterministic option — and tell you plainly when they don’t.",
    icon: "cpu",
  },
  {
    title: "Built for global scale",
    desc: "Multi-region deployments, edge caching, and load profiles tested well past your current ceiling.",
    icon: "globe",
  },
  {
    title: "Weeks, not quarters",
    desc: "Tight scope, parallel workstreams, and a working release in your hands within the first month.",
    icon: "zap",
  },
  {
    title: "One team, one thread",
    desc: "The engineers who scoped it are the engineers who build it. No handoff to a delivery pod you’ve never met.",
    icon: "users",
  },
  {
    title: "Support that answers",
    desc: "Named engineers, agreed response windows, and a real escalation path — documented before we go live.",
    icon: "headphones",
  },
];

/* ── Work ───────────────────────────────────────────────────────────────── */

/* Real shipped products, copied from sweepcode.com. `category` is a
   " · "-separated label; the filter rail matches on its words.
   - `url` is empty for work that hasn’t launched yet.
   - `image` lives in /public/projects: a website screenshot (`imageKind:
     "screen"`) or the store’s app icon (`"icon"`, shown on a `tint` backdrop).
     Entries without one get a neutral placeholder.
   - `featured` entries are the six shown on the home page.
   - Every project has its own page at /projects/<id>. Optional fields fill in
     the story there, and each block appears only when it is present:
       summary   – one or two sentences under the title
       challenge – what the client needed / what was hard
       solution  – what was built and how
       results   – [{ value: "40%", label: "faster onboarding" }, …]
       stack     – ["React", "Node.js", …] */
export const PROJECTS = [
  {
    id: "sweeptalk",
    name: "SweepTalk",
    title: "SweepTalk — multilingual voice AI",
    category: "AI · VOICE AGENTS",
    year: "2025",
    url: "https://sweeptalk.in",
    image: "/projects/sweeptalk.jpg",
    imageKind: "screen",
    featured: true,
  },
  {
    id: "365-yacht-match",
    name: "365 Yacht Match",
    title: "365 Yacht Match — swipe to charter",
    category: "MARKETPLACE · WEB",
    year: "2024",
    url: "https://365yachtmatch.com",
    image: "/projects/365-yacht-match.jpg",
    imageKind: "screen",
    featured: true,
  },
  {
    id: "newo-ai",
    name: "Newo.ai",
    title: "Newo.ai — AI virtual receptionist",
    category: "AI · RECEPTIONIST",
    year: "2025",
    url: "https://newo.ai",
    image: "/projects/newo-ai.jpg",
    imageKind: "screen",
    featured: true,
  },
  {
    id: "coa-processor",
    name: "COA Processor",
    title: "COA Processor — certificate editor",
    category: "SAAS · DOCUMENTS",
    year: "2024",
    url: "https://coaprocessor.com",
    image: "/projects/coa-processor.jpg",
    imageKind: "screen",
    featured: true,
  },
  {
    id: "str-optimizer",
    name: "STR Optimizer",
    title: "STR Optimizer — rental analytics",
    category: "SAAS · PROPTECH",
    year: "2025",
    url: "https://optimizemystr.com",
    image: "/projects/str-optimizer.jpg",
    imageKind: "screen",
    featured: true,
  },
  {
    id: "crisisor",
    name: "CrisisOR",
    title: "CrisisOR — anesthesia crisis training",
    category: "HEALTHCARE · MOBILE",
    year: "2025",
    url: "https://apps.apple.com/us/app/crisisor/id6757586457",
    linkLabel: "App Store",
    tint: "#e0626a",
  },
  {
    id: "mama-data",
    name: "Mama & Data",
    title: "Mama & Data — AI baby registry",
    category: "AI · MOBILE",
    year: "2025",
    url: "https://apps.apple.com/us/app/mama-data-baby-registry/id6468978762",
    linkLabel: "App Store",
    image: "/projects/mama-data.png",
    imageKind: "icon",
    tint: "#787cf0",
  },
  {
    id: "mama-data-button",
    name: "Mama & Data Button",
    title: "Mama & Data Button — registry helper",
    category: "CHROME EXTENSION",
    year: "2025",
    url: "https://chromewebstore.google.com/detail/mfabjjcccddhglkliojmchcbeocjidkf",
    linkLabel: "Chrome Web Store",
    image: "/projects/mama-data-button.png",
    imageKind: "icon",
    tint: "#7676f0",
  },
  {
    id: "dapme",
    name: "DapMe",
    title: "DapMe — motivation network",
    category: "SOCIAL · MOBILE",
    year: "2025",
    url: "https://apps.apple.com/us/app/dapme-app/id6759730782",
    linkLabel: "App Store",
    image: "/projects/dapme.png",
    imageKind: "icon",
    tint: "#279db8",
  },
  {
    id: "zewar-mahal",
    name: "Zewar Mahal",
    title: "Zewar Mahal — jewelry storefront",
    category: "E-COMMERCE · WEB",
    year: "2025",
    url: "https://zewarmahal.com",
    image: "/projects/zewar-mahal.jpg",
    imageKind: "screen",
  },
  {
    id: "nbs-fitness",
    name: "NBS Fitness",
    title: "NBS Fitness — training companion",
    category: "FITNESS · MOBILE",
    year: "2025",
    url: "",
    tint: "#3f9e55",
  },
  {
    id: "solken-power",
    name: "Solken Power",
    title: "Solken Power — energy solutions",
    category: "ENERGY · WEB",
    year: "2025",
    url: "https://solkenpower.com",
    image: "/projects/solken-power.jpg",
    imageKind: "screen",
    featured: true,
  },
];

/* Filter rail on /projects — same set as the live site. */
export const PROJECT_FILTERS = ["All", "AI", "SaaS", "Mobile", "Web", "Extension"];

/* ── Social proof ───────────────────────────────────────────────────────── */

export const STATS = [
  { value: 50, suffix: "+", label: "Products shipped", icon: "rocket" },
  { value: 12, suffix: "", label: "Countries served", icon: "globe" },
  { value: 99.98, suffix: "%", label: "Median uptime", decimals: 2, icon: "activity" },
  { value: 24, suffix: "/7", label: "Support coverage", icon: "headphones" },
];

/* ── Blog ───────────────────────────────────────────────────────────────── */

export const POSTS = [
  {
    id: 1,
    title: "How AI copilots are changing software development",
    category: "AI",
    date: "15 April 2026",
    readTime: "7 min",
    desc: "Copilots are shifting where engineering time goes — away from typing and toward review, specification, and verification. Here’s what that changes about team structure.",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1400&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "Inside modern data centres: the backbone of cloud computing",
    category: "Cloud",
    date: "10 April 2026",
    readTime: "9 min",
    desc: "What actually happens between your deploy command and a packet leaving a rack — and which of those layers you can realistically tune.",
    image:
      "https://images.unsplash.com/photo-1581092921461-eab62e97a780?q=80&w=1400&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "Ransomware in 2026: how businesses stay protected",
    category: "Security",
    date: "3 April 2026",
    readTime: "6 min",
    desc: "The attack pattern has moved from encryption to exfiltration. Backups alone no longer close the risk — here’s what does.",
    image:
      "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?q=80&w=1400&auto=format&fit=crop",
  },
  {
    id: 4,
    title: "Real-time analytics: turning live data into decisions",
    category: "Data",
    date: "26 March 2026",
    readTime: "8 min",
    desc: "Most teams don’t need streaming. For the ones who do, the cost is rarely the pipeline — it’s the operational discipline underneath it.",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1400&auto=format&fit=crop",
  },
  {
    id: 5,
    title: "CI/CD pipelines explained: faster releases with DevOps",
    category: "DevOps",
    date: "18 March 2026",
    readTime: "5 min",
    desc: "Deploy frequency is a symptom, not a goal. The thing worth optimising is how quickly you can safely reverse a bad change.",
    image:
      "https://images.unsplash.com/photo-1605902711834-8b11c3e3ef2f?q=80&w=1400&auto=format&fit=crop",
  },
  {
    id: 6,
    title: "Building scalable web apps with microservices",
    category: "Architecture",
    date: "10 March 2026",
    readTime: "10 min",
    desc: "Microservices solve an organisational problem before they solve a technical one. If you don’t have that problem yet, you’re buying overhead.",
    image:
      "https://images.unsplash.com/photo-1492724441997-5dc865305da7?q=80&w=1400&auto=format&fit=crop",
  },
];

/* ── Careers ────────────────────────────────────────────────────────────── */

export const JOBS = [
  {
    title: "Senior Frontend Engineer",
    stack: "React · TypeScript · WebGL",
    location: "Remote / India",
    type: "Full-time",
  },
  {
    title: "Backend Engineer",
    stack: "Python · Django · Postgres",
    location: "Remote",
    type: "Full-time",
  },
  {
    title: "Data Analyst",
    stack: "SQL · dbt · Looker",
    location: "Hybrid · Lucknow",
    type: "Internship",
  },
  {
    title: "DevOps Engineer",
    stack: "Kubernetes · Terraform · AWS",
    location: "Remote",
    type: "Full-time",
  },
];

export const PERKS = [
  {
    title: "Real systems, real scale",
    desc: "You’ll own services that carry production traffic in week one, not a sandbox nobody uses.",
  },
  {
    title: "Remote by default",
    desc: "Async-first, four core overlap hours, and a hardware budget that isn’t a negotiation.",
  },
  {
    title: "Growth on the clock",
    desc: "A learning budget and one Friday a month set aside for it — during working hours, not after them.",
  },
];

export const HIRING_STEPS = [
  { step: "Apply", desc: "A short form and your work. No cover letter." },
  { step: "Intro call", desc: "30 minutes on what you want to build next." },
  { step: "Technical", desc: "A paid take-home or a live session — your pick." },
  { step: "Offer", desc: "Decision within five working days. Always." },
];

/* ── FAQ ────────────────────────────────────────────────────────────────── */

export const FAQS = [
  {
    q: "How fast can you actually start?",
    a: "Discovery usually begins within a week of signing. For scoped work under eight weeks we can often start in three to four days.",
  },
  {
    q: "Do you work with existing codebases?",
    a: "Most of our work is on systems that already exist. We start with an architecture and risk review before touching anything, and we don’t recommend a rewrite unless the numbers justify it.",
  },
  {
    q: "How do you price engagements?",
    a: "Fixed price for well-defined scopes, monthly retainer for ongoing platform work. You get a written estimate with assumptions listed before anything is signed.",
  },
  {
    q: "Who owns the code and the IP?",
    a: "You do, in full, from the first commit. Repositories live in your organisation and we work inside them.",
  },
  {
    q: "What happens after launch?",
    a: "Every engagement ends with runbooks, architecture docs, and a handover session. If you’d rather we stayed on for monitoring and iteration, that’s a separate retainer with agreed response windows.",
  },
];
