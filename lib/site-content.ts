import { profile, projects, experience, education, certifications } from "@/lib/profile";
import type { Project, TimelineItem } from "@/types/profile";

/* -------------------------------------------------------------------------- */
/*  Navigation index                                                          */
/* -------------------------------------------------------------------------- */

export interface SectionEntry {
  /** Two-digit index shown in the nav. */
  index: string;
  label: string;
  id: string;
}

export const sections: SectionEntry[] = [
  { index: "01", label: "About", id: "about" },
  { index: "02", label: "Toolkit", id: "toolkit" },
  { index: "03", label: "Work", id: "work" },
  { index: "04", label: "Path", id: "path" },
  { index: "05", label: "Lab", id: "lab" },
  { index: "06", label: "Contact", id: "contact" },
];

/* -------------------------------------------------------------------------- */
/*  About                                                                     */
/* -------------------------------------------------------------------------- */

export const about = {
  paragraphs: [
    "I'm a BCA student at National PG College, Lucknow, working through the MERN stack by building real applications rather than tutorials. Most of my time goes to the parts that are easy to get wrong: authentication flows, API shape, data modelling, and the small interaction details that make an interface feel finished.",
    "The backend is where I've been pushing hardest — Express routes, Mongoose schemas, token handling — because that's what turns a UI into a product. Alongside that I use AI tooling daily as part of my workflow: for reviewing my own code, for exploring unfamiliar APIs, and for building things like Vega, a code explainer running on Groq.",
  ],
  now: [
    {
      key: "Learning",
      value: "TypeScript at depth, backend architecture patterns",
    },
    {
      key: "Building",
      value: "Full-stack MERN applications with real auth and data",
    },
    {
      key: "Exploring",
      value: "AI-assisted development workflows and API integration",
    },
    {
      key: "Next",
      value: "System design fundamentals, deployment and observability",
    },
  ],
};

/* -------------------------------------------------------------------------- */
/*  Toolkit                                                                   */
/* -------------------------------------------------------------------------- */

export interface StackEntry {
  name: string;
  /** What it's actually used for — shown on hover / focus. */
  note: string;
}

export const primaryStack: StackEntry[] = [
  { name: "React", note: "Component architecture, hooks, state and effects" },
  { name: "Next.js", note: "App Router, server components, routing and metadata" },
  { name: "Node.js", note: "Runtime for every backend I've written" },
  { name: "Express", note: "REST routing, middleware, error handling" },
  { name: "MongoDB", note: "Document modelling with Mongoose schemas" },
  { name: "TypeScript", note: "Typed props, API contracts, safer refactors" },
];

export interface ToolGroup {
  title: string;
  items: string[];
}

export const supportingTools: ToolGroup[] = [
  {
    title: "Interface",
    items: ["Tailwind CSS", "Framer Motion", "HTML5", "CSS3", "Canvas 2D"],
  },
  {
    title: "Server",
    items: ["REST APIs", "JWT Auth", "Nodemailer", "Mongoose", "Zod"],
  },
  {
    title: "Data",
    items: ["MongoDB", "Microsoft SQL Server", "MySQL", "SQL"],
  },
  {
    title: "Languages",
    items: ["JavaScript", "TypeScript", "Python", "C++"],
  },
  {
    title: "Workflow",
    items: ["Git", "GitHub", "VS Code", "Postman", "Linux", "Vercel"],
  },
  {
    title: "AI",
    items: ["Generative AI", "Prompt engineering", "AI APIs"],
  },
];

/* -------------------------------------------------------------------------- */
/*  Selected work                                                             */
/* -------------------------------------------------------------------------- */

export interface CasePanel {
  label: string;
  body?: string;
  items?: string[];
}

export interface WorkItem {
  index: string;
  slug: string;
  title: string;
  /** Deliberate line breaks for the display setting of the title. */
  titleLines: string[];
  category: string;
  year: string;
  summary: string;
  image: string;
  technologies: string[];
  repo: string;
  /** Only set when there is a real, reachable deployment. */
  live?: string;
  /** Layout variant — each project is composed differently. */
  layout: "featured" | "offset" | "split";
  panels: CasePanel[];
}

function bySlug(slug: string): Project {
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) throw new Error(`Unknown project slug: ${slug}`);
  return project;
}

/** Falls back to the GitHub profile rather than rendering a dead link. */
function repoOf(project: Project): string {
  return project.github ?? profile.github;
}

const portfolio = bySlug("portfolio-website");
const pulse = bySlug("pulse-music-app");
const vega = bySlug("vega-code-explainer");

export const workItems: WorkItem[] = [
  {
    index: "01",
    slug: portfolio.slug,
    title: "My Portfolio Website",
    titleLines: ["My Portfolio", "Website"],
    category: "Interaction / Front-end engineering",
    year: "2026",
    summary:
      "The site you are reading. A 270-frame illustrated sequence scrubbed by scroll position on a single canvas, wrapped in an editorial layout with a designed light and dark mode.",
    image: portfolio.image,
    technologies: portfolio.technologies,
    repo: repoOf(portfolio),
    live: portfolio.demo,
    layout: "featured",
    panels: [
      {
        label: "Overview",
        body: "A personal site built to be a piece of engineering rather than a template. The hero is a hand-driven frame sequence: 270 JPGs decoded into one canvas element and mapped directly to scroll offset, so scrolling down plays forward and scrolling up plays backward with no timeline of its own.",
      },
      {
        label: "System design",
        items: [
          "Single canvas, 270 frames, index derived from scroll offset — no video element",
          "Concurrency-limited image queue with a prefetch radius around the active frame",
          "Layout measured once and cached; the scroll handler does arithmetic only",
          "requestAnimationFrame smoothing loop that self-terminates when it catches up",
          "Device-pixel-ratio capping and a lighter decode path on mobile",
        ],
      },
      {
        label: "Tech stack",
        items: portfolio.technologies,
      },
      {
        label: "Key decisions",
        items: [
          "Canvas over <video>: scroll-accurate scrubbing in both directions, no codec seek latency",
          "CSS custom property for scroll progress so overlay motion never round-trips through React",
          "prefers-reduced-motion collapses the sequence to a single static frame",
          "Capability detection strips grain, guides and transitions on low-end devices",
        ],
      },
      {
        label: "Result",
        body: "A hero that responds frame-for-frame to input on desktop and mid-range phones, with the whole page still rendering as plain semantic HTML when motion is switched off.",
      },
    ],
  },
  {
    index: "02",
    slug: pulse.slug,
    title: "Pulse — Simple Music App",
    titleLines: ["Pulse —", "Simple Music App"],
    category: "Full-stack application",
    year: "2026",
    summary:
      "A music app in two halves that ship separately: an Express and MongoDB API behind listener/artist auth, and a React client whose player keeps running while you move between views.",
    image: pulse.image,
    technologies: pulse.technologies,
    repo: repoOf(pulse),
    live: pulse.demo,
    layout: "offset",
    panels: [
      {
        label: "Overview",
        body: "One repository, two independent applications. The backend owns the data — users, tracks, albums — and the frontend is a browsing surface with a persistent audio player: home, search, library and album views, plus an artist studio for publishing.",
      },
      {
        label: "System design",
        items: [
          "Express API split into routes, controllers, middleware, models and services",
          "Mongoose models for user, music and album; MongoDB for storage",
          "Two auth guards — one for any signed-in listener, one that also requires the artist role",
          "Track uploads held in memory by Multer, then handed to ImageKit through a storage service",
          "React and Vite client with a footer player: prev/next wrap-around, scrubbing, volume, auto-advance",
          "Backend deployed to Render from a render.yaml blueprint, frontend to Vercel, wired by VITE_API_URL and CLIENT_URL",
        ],
      },
      {
        label: "Tech stack",
        items: pulse.technologies,
      },
      {
        label: "Key decisions",
        items: [
          "Role checks live in middleware, so publishing routes cannot be reached by a plain listener",
          "Audio files never touch the API's disk — Multer keeps them in memory and ImageKit stores them",
          "Search filters the already-loaded catalogue on the client instead of adding a query endpoint",
          "The player sits outside the view switch so playback survives navigation",
        ],
      },
      {
        label: "Result",
        body: "A working two-tier deployment — API on Render, client on Vercel — where signing up as an artist, publishing a track and playing it back all run end to end.",
      },
    ],
  },
  {
    index: "03",
    slug: vega.slug,
    title: "React Code Explainer — powered by Groq",
    titleLines: ["React Code", "Explainer"],
    category: "AI integration / Tooling",
    year: "2026",
    summary:
      "Vega. Paste a snippet, pick how deep to go, and get a structured reading back — steps, key concepts, complexity, things to watch. The Groq key stays on the server.",
    image: vega.image,
    technologies: vega.technologies,
    repo: repoOf(vega),
    layout: "split",
    panels: [
      {
        label: "Overview",
        body: "A code explainer built around Groq's inference API. The editor takes a snippet, a language and a depth — quick, balanced or deep — and the response comes back as sections rather than a wall of prose: a summary, numbered steps, key concepts, time and space complexity, and anything worth noticing.",
      },
      {
        label: "System design",
        items: [
          "React and Vite client posting { code, language, depth } to POST /api/explain",
          "Express server holds GROQ_API_KEY and calls Groq — the key is never sent to the browser",
          "Model configurable through GROQ_MODEL, defaulting to llama-3.3-70b-versatile",
          "One process serves both the API and the built React app on a single port",
          "Deployed as a Render Web Service rather than a static site, since the server is required",
        ],
      },
      {
        label: "Tech stack",
        items: vega.technologies,
      },
      {
        label: "Key decisions",
        items: [
          "Proxy the model behind Express so the API key stays server-side",
          "Ask for a structured response and render section by section, each one conditional on being present",
          "Check the response content-type before parsing, so an HTML error page cannot crash the client",
          "Name the failure: a 404 tells you the API is not deployed instead of showing a generic error",
        ],
      },
      {
        label: "Result",
        body: "A tool I use on unfamiliar code, and a practical lesson in building around a model — where to put the key, what to do when the response is not the shape you asked for, and how to say so in the interface.",
      },
    ],
  },
];

/** Everything else worth a link, kept out of the featured set on purpose. */
export interface MoreProject {
  name: string;
  note: string;
  href: string;
}

export const moreProjects: MoreProject[] = [
  {
    name: "avenx-js",
    note: "Compiler-driven JavaScript framework with proxy-based reactivity",
    href: "https://github.com/Harshitbro-ctrlv/avenx-js",
  },
  {
    name: "StreetSync",
    note: "Prototype aimed at supporting street vendors",
    href: "https://github.com/Harshitbro-ctrlv/StreetSync",
  },
  {
    name: "StreetSetu",
    note: "JavaScript — deployed on Vercel",
    href: "https://github.com/Harshitbro-ctrlv/StreetSetu",
  },
  {
    name: "jarvis",
    note: "Python voice assistant — speech recognition, text to speech, GPT-3.5 answers",
    href: "https://github.com/Harshitbro-ctrlv/jarvis",
  },
  {
    name: "Apple-Web-Clone",
    note: "JavaScript — layout and interaction practice",
    href: "https://github.com/Harshitbro-ctrlv/Apple-Web-Clone",
  },
  {
    name: "Leetcode-journey",
    note: "C++ — solutions from the practice log",
    href: "https://github.com/Harshitbro-ctrlv/Leetcode-journey",
  },
];

/** Case-study lookup for the /projects/[slug] route. */
export function workBySlug(slug: string): WorkItem | undefined {
  return workItems.find((item) => item.slug === slug);
}

/* -------------------------------------------------------------------------- */
/*  Path — experience, education, certifications                              */
/* -------------------------------------------------------------------------- */
export const experienceItems: TimelineItem[] = experience;
export const educationItems: TimelineItem[] = education;
export const certificationItems = certifications;

/* -------------------------------------------------------------------------- */
/*  Problem-solving lab                                                       */
/* -------------------------------------------------------------------------- */

export const focusAreas = [
  { name: "Arrays", note: "Traversal, in-place mutation, prefix sums" },
  { name: "Strings", note: "Parsing, comparison, building without churn" },
  { name: "Two pointers", note: "Converging scans on sorted input" },
  { name: "Sliding window", note: "Substring and subarray constraints" },
  { name: "Hashing", note: "Frequency maps, lookup in place of nesting" },
  { name: "Stack", note: "Adjacency, matching, monotonic scans" },
];

export const labNote =
  "I work through problems in C++ and Python to keep the fundamentals sharp — not to collect a score. The point is recognising which shape a problem has before writing anything.";

/* -------------------------------------------------------------------------- */
/*  Contact + footer                                                          */
/* -------------------------------------------------------------------------- */

/** Secondary destinations. The email address is handled on its own, as the
 *  primary action in the contact section. */
export const contactLinks = [
  { label: "GitHub", action: "Open", href: profile.github },
  { label: "LinkedIn", action: "Connect", href: profile.linkedin },
  { label: "LeetCode", action: "View", href: profile.leetcode },
  { label: "Résumé", action: "PDF", href: profile.resume },
];

export const footerMeta = [
  { label: "Built with", value: "Next.js" },
  { label: "Deployed on", value: "Vercel" },
  { label: "Year", value: "2026" },
];
