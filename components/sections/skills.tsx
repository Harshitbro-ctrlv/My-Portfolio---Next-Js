"use client";

import { Reveal } from "@/components/ui/motion";
import { ReactNode } from "react";
import { useDeviceCapabilities } from "@/hooks/use-device-capabilities";
import {
  siReact,
  siNextdotjs,
  siTypescript,
  siJavascript,
  siTailwindcss,
  siDaisyui,
  siHtml5,
  siCss,
  siNodedotjs,
  siExpress,
  siMongodb,
  siMongoose,
  siMysql,
  siPython,
  siCplusplus,
  siGit,
  siGithub,
  siPostman,
  siLinux,
} from "simple-icons";

interface BrandIconData {
  path: string;
  hex: string;
}

// Renders an official Simple Icons brand logo.
function BrandIcon({ icon, color }: { icon: BrandIconData; color?: string }) {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill={color ?? `#${icon.hex}`} aria-hidden="true">
      <path d={icon.path} />
    </svg>
  );
}

// Tech Icons Component — official brand logos via Simple Icons,
// generic Lucide-style glyphs for non-brand concepts.
function TechIcon({ name }: { name: string }): ReactNode {
  switch (name) {
    case "React":
    case "React.js":
      return <BrandIcon icon={siReact} />;

    case "Next.js":
      // Official hex is black — invisible on dark cards, so use theme foreground.
      return <BrandIcon icon={siNextdotjs} color="currentColor" />;

    case "TypeScript":
      return <BrandIcon icon={siTypescript} />;

    case "JavaScript":
    case "JavaScript (ES6+)":
      return <BrandIcon icon={siJavascript} />;

    case "Tailwind CSS":
      return <BrandIcon icon={siTailwindcss} />;

    case "DaisyUI":
      return <BrandIcon icon={siDaisyui} />;

    case "HTML":
    case "HTML5":
      return <BrandIcon icon={siHtml5} />;

    case "CSS":
    case "CSS3":
      return <BrandIcon icon={siCss} />;

    case "Node.js":
      return <BrandIcon icon={siNodedotjs} />;

    case "Express":
    case "Express.js":
      return <BrandIcon icon={siExpress} color="currentColor" />;

    case "MongoDB":
      return <BrandIcon icon={siMongodb} />;

    case "Mongoose":
      return <BrandIcon icon={siMongoose} />;

    case "MySQL":
      return <BrandIcon icon={siMysql} />;

    case "Python":
      return <BrandIcon icon={siPython} />;

    case "C++":
      return <BrandIcon icon={siCplusplus} />;

    case "Git":
      return <BrandIcon icon={siGit} />;

    case "GitHub":
      return <BrandIcon icon={siGithub} color="currentColor" />;

    case "Postman":
      return <BrandIcon icon={siPostman} />;

    case "Linux":
      return <BrandIcon icon={siLinux} />;

    case "REST APIs":
      return (
        <svg className="h-5 w-5 text-[#38BDF8]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      );

    case "Authentication":
    case "JWT Auth":
      return (
        <svg className="h-5 w-5 text-[#F59E0B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      );

    case "SQL":
    case "SQL Server":
    case "Microsoft SQL Server":
      return (
        <svg className="h-5 w-5 text-[#00758F]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <ellipse cx="12" cy="5" rx="9" ry="3" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
        </svg>
      );

    case "Generative AI":
    case "Prompt Engineering":
    case "AI APIs":
      return (
        <svg className="h-5 w-5 text-[#A855F7]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      );

    default:
      return (
        <svg className="h-5 w-5 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      );
  }
}


const skillGroups = [
  {
    category: "Frontend",
    items: [
      { name: "React", proficiency: "Advanced" },
      { name: "Next.js", proficiency: "Advanced" },
      { name: "TypeScript", proficiency: "Advanced" },
      { name: "JavaScript", proficiency: "Expert" },
      { name: "Tailwind CSS", proficiency: "Advanced" },
      { name: "DaisyUI", proficiency: "Advanced" },
      { name: "HTML", proficiency: "Expert" },
      { name: "CSS", proficiency: "Advanced" },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Node.js", proficiency: "Advanced" },
      { name: "Express", proficiency: "Advanced" },
      { name: "REST APIs", proficiency: "Advanced" },
      { name: "Authentication", proficiency: "Intermediate" },
    ],
  },
  {
    category: "Database",
    items: [
      { name: "MongoDB", proficiency: "Advanced" },
      { name: "Mongoose", proficiency: "Advanced" },
      { name: "SQL Server", proficiency: "Intermediate" },
      { name: "MySQL", proficiency: "Intermediate" },
    ],
  },
  {
    category: "Languages",
    items: [
      { name: "JavaScript", proficiency: "Expert" },
      { name: "Python", proficiency: "Intermediate" },
      { name: "C++", proficiency: "Intermediate" },
      { name: "SQL", proficiency: "Advanced" },
    ],
  },
  {
    category: "AI / Tools",
    items: [
      { name: "Generative AI", proficiency: "Intermediate" },
      { name: "Prompt Engineering", proficiency: "Intermediate" },
      { name: "AI APIs", proficiency: "Intermediate" },
    ],
  },
  {
    category: "Developer Tools",
    items: [
      { name: "Git", proficiency: "Advanced" },
      { name: "GitHub", proficiency: "Advanced" },
      { name: "VS Code", proficiency: "Expert" },
      { name: "Postman", proficiency: "Advanced" },
      { name: "Linux", proficiency: "Intermediate" },
    ],
  },
];

export function Skills() {
  const { isLowEnd, prefersReducedMotion } = useDeviceCapabilities();
  const shouldAnimate = !isLowEnd && !prefersReducedMotion;

  return (
    <section id="skills" className="py-20 sm:py-28 content-auto-lg">
      <div className="section-shell">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-accent mb-4">
            Toolkit
          </p>
          <h2 className="text-display-sm font-light tracking-tight text-foreground sm:text-display-md mb-4 text-balance">
            Technologies I work with daily.
          </h2>
          <p className="text-body-md text-muted max-w-xl">
            A practical toolkit built around the MERN stack, extended with TypeScript, modern tooling, and AI-assisted workflows.
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-12 space-y-8">
            {skillGroups.map((group, groupIndex) => (
              <div
                key={group.category}
                className="bg-surface border border-subtle rounded-xl overflow-hidden transition-all duration-200 hover:border-border shadow-sm hover:shadow-md"
              >
                <div className="px-6 py-4 border-b border-subtle bg-subtle/40">
                  <div className="flex items-center justify-between">
                    <h3 className="text-heading-sm font-medium text-foreground">
                      {group.category}
                    </h3>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                      {group.items.length} technologies
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
                    {group.items.map((skill, skillIndex) => (
                      <div
                        key={skill.name}
                        className={`
                          group flex items-center gap-3.5 p-3.5 rounded-lg bg-subtle/30 border border-subtle/50 
                          hover:border-accent/40 hover:bg-subtle/60 transition-all duration-200
                          ${shouldAnimate ? "hover:-translate-y-0.5" : ""}
                        `}
                        style={{
                          animationDelay: `${groupIndex * 0.04 + skillIndex * 0.01}s`,
                        }}
                      >
                        <div className={`
                          flex-shrink-0 grid h-9 w-9 place-items-center rounded-md bg-surface border border-subtle 
                          group-hover:border-accent/30 transition-all duration-200
                          ${shouldAnimate ? "group-hover:scale-105" : ""}
                        `}>
                          <TechIcon name={skill.name} />
                        </div>
                        <div className="flex flex-col min-w-0">
                          <dt className="font-medium text-sm text-foreground truncate">
                            {skill.name}
                          </dt>
                          <dd className="font-mono text-[10px] text-muted">
                            {skill.proficiency}
                          </dd>
                        </div>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
