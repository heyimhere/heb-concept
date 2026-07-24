// Content model for the H-E-B concept landing page.
// All copy lives here so components stay presentational.

export const CONTACT = {
  name: "Jose Alvarez",
  title: "Senior Software Engineer · Full-Stack",
  location: "Austin, TX",
  email: "logan.jma@gmail.com",
  linkedin: "https://www.linkedin.com/in/jose-alvarez-861023123",
  portfolio: "https://raysilvers.tech",
} as const;

// --- Nav ---------------------------------------------------------------
export type NavLink = { label: string; href: string; caret?: boolean };

export const NAV_LINKS: NavLink[] = [
  { label: "Shop", href: "#skills", caret: true },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Values", href: "#values" },
  { label: "More", href: "#contact", caret: true },
];

// --- Search ------------------------------------------------------------
// Maps a typed query to a section id so search can scroll + highlight it.
export type SearchTarget = { id: string; label: string; keywords: string[] };

export const SEARCH_INDEX: SearchTarget[] = [
  {
    id: "skills",
    label: "Skills",
    keywords: [
      "skill", "skills", "react", "next", "nextjs", "typescript", "ts",
      "node", "postgres", "postgresql", "sql", "docker", "websocket",
      "websockets", "angular", "sass", "vitest", "test", "testing",
      "frontend", "backend", "tooling", "stack", "table", "bring",
    ],
  },
  {
    id: "experience",
    label: "Experience",
    keywords: [
      "experience", "work", "job", "jobs", "history", "order", "resume",
      "career", "role", "roles", "marriott", "maark", "onesky", "tuvoli",
      "aviation", "hyperactive", "healthcare", "hospitality",
    ],
  },
  {
    id: "projects",
    label: "Projects",
    keywords: [
      "project", "projects", "ruunt", "hora", "infinite", "loop", "cult",
      "ray", "silvers", "book", "wire", "portfolio", "finest", "blog",
    ],
  },
  {
    id: "values",
    label: "Values",
    keywords: [
      "value", "values", "service", "heart", "innovation", "spirit", "why",
      "people",
    ],
  },
  {
    id: "contact",
    label: "Contact",
    keywords: [
      "contact", "hire", "email", "hello", "linkedin", "reach", "talk",
      "checkout", "check", "get in touch",
    ],
  },
];

// --- Value tiles (H-E-B core values -> Jose) ---------------------------
export type ValueTile = {
  value: string;
  headline: string;
  blurb: string;
  badge: string;
  icon: "service" | "heart" | "innovation";
};

export const VALUE_TILES: ValueTile[] = [
  {
    value: "Service",
    headline: "8 years owning features people rely on",
    blurb:
      "Shipped production React and Node across regulated, high-stakes industries like aviation, hospitality, and healthcare, where the software actually had to work.",
    badge: "Aisle 1",
    icon: "service",
  },
  {
    value: "Heart",
    headline: "The engineer who picks up the work nobody wants",
    blurb:
      "Mentored junior engineers through onboarding and code review, and consistently took on the cross-stack tickets that keep a sprint on track.",
    badge: "Aisle 2",
    icon: "heart",
  },
  {
    value: "Innovation",
    headline: "AI-assisted development, every single day",
    blurb:
      "Claude Code and modern tooling are core to how I build, and I drove full TypeScript adoption across the stack to kill a whole class of runtime bugs.",
    badge: "Aisle 3",
    icon: "innovation",
  },
];

// --- Skills shelf ("What I bring to the table") ------------------------
export type SkillProduct = {
  name: string;
  aisle: "Frontend" | "Backend" | "Tooling";
  years: string;
  note: string;
  badge?: string;
  monogram: string;
};

export const SKILLS: SkillProduct[] = [
  {
    name: "React & Next.js",
    aisle: "Frontend",
    years: "8+ yrs",
    note: "per stack",
    badge: "Best value",
    monogram: "⚛",
  },
  {
    name: "Full-stack TypeScript",
    aisle: "Frontend",
    years: "6+ yrs",
    note: "front to back",
    monogram: "TS",
  },
  {
    name: "Node REST APIs",
    aisle: "Backend",
    years: "8+ yrs",
    note: "Express & beyond",
    monogram: "{ }",
  },
  {
    name: "PostgreSQL + ORMs",
    aisle: "Backend",
    years: "Drizzle · Sequelize",
    note: "modeled & indexed",
    monogram: "SQL",
  },
  {
    name: "Real-time / WebSockets",
    aisle: "Backend",
    years: "Live chat",
    note: "shipped in prod",
    badge: "Fresh",
    monogram: "⇄",
  },
  {
    name: "Docker & CI/CD",
    aisle: "Tooling",
    years: "GitHub Actions",
    note: "deploy pipeline",
    monogram: "⬡",
  },
  {
    name: "Angular & Sass",
    aisle: "Frontend",
    years: "3 yrs",
    note: "legacy-friendly",
    monogram: "A",
  },
  {
    name: "Vitest & testing",
    aisle: "Tooling",
    years: "always",
    note: "the judgment is mine",
    monogram: "✓",
  },
];

// --- Projects shelf ("Our Finest") -------------------------------------
export type Project = {
  name: string;
  tagline: string;
  stack: string[];
  price: string;
  note: string;
  featured?: boolean;
};

export const PROJECTS: Project[] = [
  {
    name: "Ruunt Hora",
    tagline:
      "Real-time event coordination platform that I designed, built, and shipped myself.",
    stack: ["Next.js", "TypeScript", "Node WS", "PostgreSQL", "DigitalOcean"],
    price: "Our Finest",
    note: "mobile-first · dockerized",
    featured: true,
  },
  {
    name: "Infinite Loop Cult",
    tagline:
      "A developer-focused social platform for sharing projects and building in public.",
    stack: ["React", "Node", "MongoDB"],
    price: "Fan favorite",
    note: "build in public",
  },
  {
    name: "Ray Silvers Tech",
    tagline:
      "Personal technical blog and portfolio featuring engineering case studies and long-form writing.",
    stack: ["Next.js", "TailwindCSS", "MDX"],
    price: "House brand",
    note: "raysilvers.tech",
  },
  {
    name: "Book of the Wire",
    tagline:
      "A self-published technical book blending engineering with creative storytelling.",
    stack: ["Writing", "Publishing", "Self-published"],
    price: "Limited edition",
    note: "owned the whole pipeline",
  },
];

// --- Experience ("Order history") --------------------------------------
export type Role = {
  company: string;
  context: string;
  title: string;
  dates: string;
  win: string;
};

export const EXPERIENCE: Role[] = [
  {
    company: "Independent Engineer",
    context: "Personal projects & continued practice",
    title: "Full-Stack Engineer",
    dates: "Apr 2023 – Present",
    win: "Shipping full-stack projects solo, from design to release to production monitoring, while going deep on DSA and system design.",
  },
  {
    company: "Maark",
    context: "Marriott hospitality platform · 8,000+ properties",
    title: "Software Engineer",
    dates: "Jan 2022 – Mar 2023",
    win: "Designed a REST endpoint that bridged a locked legacy system into the booking flow through a strict JSON Schema contract, turning a cross-team headache into a routine batch job.",
  },
  {
    company: "OneSky Flight / Tuvoli",
    context: "Private-aviation quoting platform",
    title: "Software Engineer",
    dates: "May 2019 – Jan 2022",
    win: "Helped turn empty return flights (dead legs) into matched, revenue-generating trips, and drove full-stack TypeScript adoption to cut runtime errors.",
  },
  {
    company: "HyperActive, Inc.",
    context: "Clinical training tools · 3 healthcare clients",
    title: "JavaScript Developer",
    dates: "Apr 2018 – May 2019",
    win: "Architected a custom CMS and performant React UIs used to demo medical procedures internally and at industry conferences.",
  },
];

// --- "Why H-E-B" reasons ----------------------------------------------
export const WHY_HEB: string[] = [
  "I'm already in Austin, so H-E-B isn't a relocation. It's home turf.",
  "I've spent my career in industries where the software has to earn trust. Groceries feed families, and the bar is the same.",
  "H-E-B calls itself a people business that just happens to sell groceries. That's already how I work: I own a feature from the first commit to production, watch how people really use it, and keep making it better.",
];
