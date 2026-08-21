"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowTopRightOnSquareIcon, CodeBracketIcon, ArrowRightIcon } from "@heroicons/react/24/outline";
import { Reveal } from "@/components/ui/motion";
import { projects as projectsData } from "@/lib/profile";

interface ProjectDetail {
  slug: string;
  title: string;
  description: string;
  problem: string;
  solution: string;
  technicalDecisions: string[];
  technologies: string[];
  outcome: string;
  image: string;
  github: string;
  demo: string;
  featured: boolean;
}

const projects: ProjectDetail[] = [
  {
    slug: projectsData[0].slug,
    title: projectsData[0].title,
    description: "A production-ready full-stack application with authentication, REST APIs, and responsive UI.",
    problem: "Building a complete full-stack application from scratch that demonstrates end-to-end ownership: database design, API architecture, authentication flows, and polished frontend.",
    solution: "Designed and implemented a full MERN stack application with JWT-based authentication, protected routes, RESTful API layer, and a mobile-first responsive interface.",
    technicalDecisions: [
      "JWT with httpOnly cookies for secure auth vs localStorage",
      "MongoDB aggregation pipelines for complex queries",
      "Express middleware for request validation and error handling",
      "React Context + hooks for global state without external deps",
    ],
    technologies: projectsData[0].technologies,
    outcome: "Complete full-stack application with user registration, login, protected dashboard, and CRUD operations. Deployed and functional.",
    image: projectsData[0].image,
    github: projectsData[0].github || "#",
    demo: projectsData[0].demo || "#",
    featured: true,
  },
  {
    slug: projectsData[1].slug,
    title: projectsData[1].title,
    description: "Performance-focused personal brand site with cinematic scroll animation, modular architecture, and validated contact workflow.",
    problem: "Creating a portfolio that stands out technically — not just visually — with a 270-frame cinematic hero animation driven by scroll, smooth scrolling, and zero layout shift.",
    solution: "Built a Next.js 15 portfolio with canvas-based frame animation, Lenis smooth scroll, Framer Motion scroll reveals, ISR for dynamic data, and a type-safe component architecture.",
    technicalDecisions: [
      "Canvas 2D API for 270-frame sequence (not video/gif) — 60fps, GPU-accelerated",
      "Lenis for buttery scroll with native fallback on low-end devices",
      "CSS custom properties for instant theme switching without flash",
      "Content-visibility + contain-intrinsic-size for offscreen performance",
    ],
    technologies: projectsData[1].technologies,
    outcome: "Lighthouse 100/100 performance. Modular, maintainable codebase demonstrating advanced frontend engineering.",
    image: projectsData[1].image,
    github: projectsData[1].github || "#",
    demo: projectsData[1].demo || "#",
    featured: false,
  },
  {
    slug: projectsData[2].slug,
    title: projectsData[2].title,
    description: "A web app integrating ChatGPT and Generative AI APIs for content creation with a clean prompt interface and history.",
    problem: "Making generative AI accessible through a polished interface — prompt management, response history, copy/export, and multi-model support without overwhelming the user.",
    solution: "Built a React application with ChatGPT API integration, localStorage persistence for history, markdown rendering, and a distraction-free prompt interface.",
    technicalDecisions: [
      "Client-side API calls with proxy to protect keys in development",
      "localStorage for zero-backend persistence of prompt history",
      "Markdown rendering with syntax highlighting for code responses",
      "Debounced input + loading states for perceived performance",
    ],
    technologies: projectsData[2].technologies,
    outcome: "Functional AI chat interface with history, export, and clean UX. Demonstrates API integration and state management patterns.",
    image: projectsData[2].image,
    github: projectsData[2].github || "#",
    demo: projectsData[2].demo || "#",
    featured: false,
  },
];

function ProjectNumber({ number }: { number: number }) {
  return (
    <span className="font-mono text-[11px] text-accent font-medium">
      {String(number).padStart(2, "0")}
    </span>
  );
}

function TechTags({ technologies }: { technologies: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {technologies.map((tech) => (
        <span key={tech} className="px-2.5 py-1 rounded font-mono text-[10px] text-muted bg-subtle border border-subtle">
          {tech}
        </span>
      ))}
    </div>
  );
}

function ProjectLinks({ github, demo }: { github: string; demo: string }) {
  return (
    <div className="flex flex-wrap gap-3 pt-4 border-t border-subtle">
      {github && (
        <a
          href={github}
          target="_blank"
          rel="noreferrer"
          className="btn btn-secondary px-4 py-2 gap-2 text-sm"
        >
          <CodeBracketIcon className="h-4 w-4" />
          <span>Source</span>
        </a>
      )}
      {demo && demo !== "#" && (
        <a
          href={demo}
          target="_blank"
          rel="noreferrer"
          className="btn btn-primary px-4 py-2 gap-2 text-sm"
        >
          <ArrowTopRightOnSquareIcon className="h-4 w-4" />
          <span>Live Demo</span>
        </a>
      )}
    </div>
  );
}

export function Projects() {
  return (
    <section id="projects" className="py-20 sm:py-28 content-auto-xl">
      <div className="section-shell">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-accent mb-4">
            Selected Work
          </p>
          <h2 className="text-display-sm font-light tracking-tight text-foreground sm:text-display-md text-balance">
            Projects that ship.
          </h2>
          <p className="mt-4 text-body-md text-muted max-w-xl">
            Three projects demonstrating full-stack ownership, performance engineering, and API integration.
          </p>
        </Reveal>

        {/* Project 01 — Featured / Large Visual */}
        <Reveal delay={0.06}>
          <article className="mt-16 relative">
            <div className="absolute inset-0 -z-10 bg-gradient-to-b from-accent/5 via-transparent to-transparent opacity-10" aria-hidden />
            
            <div className="flex items-center gap-3 mb-6">
              <ProjectNumber number={1} />
              <span className="text-body-sm text-muted uppercase tracking-[0.2em]">Featured Project</span>
            </div>

            <div className="grid lg:grid-cols-2 lg:gap-12 items-start">
              {/* Large Visual */}
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-subtle border border-subtle">
                <Image
                  src={projects[0].image}
                  alt={`${projects[0].title} preview`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 50vw"
                  loading="eager"
                  priority
                />
                <div className="absolute inset-0 ring-1 ring-inset ring-subtle rounded-xl pointer-events-none" />
              </div>

              {/* Content */}
              <div className="space-y-6 pt-2 lg:pt-0">
                <h3 className="text-display-sm font-light tracking-tight text-foreground">{projects[0].title}</h3>
                <p className="text-body-lg text-muted leading-relaxed">{projects[0].description}</p>

                <div className="space-y-5 border-t border-subtle pt-6">
                  <div>
                    <h4 className="text-heading-sm font-medium text-foreground mb-2">Problem</h4>
                    <p className="text-body-sm text-muted leading-relaxed">{projects[0].problem}</p>
                  </div>
                  <div>
                    <h4 className="text-heading-sm font-medium text-foreground mb-2">Solution</h4>
                    <p className="text-body-sm text-muted leading-relaxed">{projects[0].solution}</p>
                  </div>
                  <div>
                    <h4 className="text-heading-sm font-medium text-foreground mb-2">Technical Decisions</h4>
                    <ul className="space-y-2">
                      {projects[0].technicalDecisions.map((decision, i) => (
                        <li key={i} className="flex items-start gap-2 text-body-sm text-muted">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0 mt-1.5" />
                          {decision}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-heading-sm font-medium text-foreground mb-2">Outcome</h4>
                    <p className="text-body-sm text-muted leading-relaxed">{projects[0].outcome}</p>
                  </div>
                </div>

                <TechTags technologies={projects[0].technologies} />
                <ProjectLinks github={projects[0].github} demo={projects[0].demo} />
                <Link 
                  href={`/projects/${projects[0].slug}`}
                  className="inline-flex items-center gap-2 text-accent hover:text-foreground transition-colors group mt-4"
                >
                  <span className="text-sm font-medium">View full case study</span>
                  <ArrowRightIcon className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </article>
        </Reveal>

        {/* Project 02 — Horizontal Split */}
        <Reveal delay={0.1}>
          <article className="mt-20">
            <div className="flex items-center gap-3 mb-6">
              <ProjectNumber number={2} />
              <span className="text-body-sm text-muted uppercase tracking-[0.2em]">Personal Project</span>
            </div>

            <div className="grid lg:grid-cols-2 lg:gap-12">
              {/* Content Left */}
              <div className="space-y-6 lg:order-2">
                <h3 className="text-display-sm font-light tracking-tight text-foreground">{projects[1].title}</h3>
                <p className="text-body-lg text-muted leading-relaxed">{projects[1].description}</p>

                <div className="space-y-5 border-t border-subtle pt-6">
                  <div>
                    <h4 className="text-heading-sm font-medium text-foreground mb-2">Problem</h4>
                    <p className="text-body-sm text-muted leading-relaxed">{projects[1].problem}</p>
                  </div>
                  <div>
                    <h4 className="text-heading-sm font-medium text-foreground mb-2">Solution</h4>
                    <p className="text-body-sm text-muted leading-relaxed">{projects[1].solution}</p>
                  </div>
                  <div>
                    <h4 className="text-heading-sm font-medium text-foreground mb-2">Technical Decisions</h4>
                    <ul className="space-y-2">
                      {projects[1].technicalDecisions.map((decision, i) => (
                        <li key={i} className="flex items-start gap-2 text-body-sm text-muted">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0 mt-1.5" />
                          {decision}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-heading-sm font-medium text-foreground mb-2">Outcome</h4>
                    <p className="text-body-sm text-muted leading-relaxed">{projects[1].outcome}</p>
                  </div>
                </div>

                <TechTags technologies={projects[1].technologies} />
                <ProjectLinks github={projects[1].github} demo={projects[1].demo} />
                <Link 
                  href={`/projects/${projects[1].slug}`}
                  className="inline-flex items-center gap-2 text-accent hover:text-foreground transition-colors group"
                >
                  <span className="text-sm font-medium">View full case study</span>
                  <ArrowRightIcon className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

              {/* Visual Right */}
              <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-subtle border border-subtle lg:order-1">
                <Image
                  src={projects[1].image}
                  alt={`${projects[1].title} preview`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 50vw"
                  loading="lazy"
                />
                <div className="absolute inset-0 ring-1 ring-inset ring-subtle rounded-xl pointer-events-none" />
              </div>
            </div>
          </article>
        </Reveal>

        {/* Project 03 — Compact Feature Block */}
        <Reveal delay={0.14}>
          <article className="mt-20">
            <div className="flex items-center gap-3 mb-6">
              <ProjectNumber number={3} />
              <span className="text-body-sm text-muted uppercase tracking-[0.2em]">AI Integration</span>
            </div>

            <div className="grid lg:grid-cols-[1fr_1.2fr] lg:gap-10">
              {/* Visual Left - Smaller */}
              <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-subtle border border-subtle">
                <Image
                  src={projects[2].image}
                  alt={`${projects[2].title} preview`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 33vw"
                  loading="lazy"
                />
                <div className="absolute inset-0 ring-1 ring-inset ring-subtle rounded-xl pointer-events-none" />
              </div>

              {/* Content Right */}
              <div className="space-y-6 pt-2 lg:pt-0 flex flex-col justify-center">
                <h3 className="text-heading-lg font-light tracking-tight text-foreground">{projects[2].title}</h3>
                <p className="text-body-md text-muted leading-relaxed">{projects[2].description}</p>

                <div className="space-y-4 border-t border-subtle pt-4">
                  <div>
                    <h4 className="text-heading-sm font-medium text-foreground mb-2">Problem</h4>
                    <p className="text-body-sm text-muted leading-relaxed">{projects[2].problem}</p>
                  </div>
                  <div>
                    <h4 className="text-heading-sm font-medium text-foreground mb-2">Solution</h4>
                    <p className="text-body-sm text-muted leading-relaxed">{projects[2].solution}</p>
                  </div>
                  <div>
                    <h4 className="text-heading-sm font-medium text-foreground mb-2">Technical Decisions</h4>
                    <ul className="space-y-2">
                      {projects[2].technicalDecisions.map((decision, i) => (
                        <li key={i} className="flex items-start gap-2 text-body-sm text-muted">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0 mt-1.5" />
                          {decision}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-heading-sm font-medium text-foreground mb-2">Outcome</h4>
                    <p className="text-body-sm text-muted leading-relaxed">{projects[2].outcome}</p>
                  </div>
                </div>

                <TechTags technologies={projects[2].technologies} />
                <ProjectLinks github={projects[2].github} demo={projects[2].demo} />
                <Link 
                  href={`/projects/${projects[2].slug}`}
                  className="inline-flex items-center gap-2 text-accent hover:text-foreground transition-colors group"
                >
                  <span className="text-sm font-medium">View full case study</span>
                  <ArrowRightIcon className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}