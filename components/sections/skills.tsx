"use client";

import { CircleStackIcon, CodeBracketIcon, CommandLineIcon, CpuChipIcon, SparklesIcon, WrenchIcon } from "@heroicons/react/24/outline";
import { skills } from "@/lib/profile";
import { SectionHeading } from "@/components/ui/motion";

const groupIcons: Record<string, React.ReactNode> = {
  Frontend: <CodeBracketIcon className="h-6 w-6" />,
  Backend: <CpuChipIcon className="h-6 w-6" />,
  Database: <CircleStackIcon className="h-6 w-6" />,
  Languages: <CommandLineIcon className="h-6 w-6" />,
  "AI & Tools": <SparklesIcon className="h-6 w-6" />,
  "Dev Tools": <WrenchIcon className="h-6 w-6" />,
};

const groupDescriptions: Record<string, string> = {
  Frontend: "Building responsive, accessible interfaces with React, Next.js, and Tailwind CSS.",
  Backend: "Creating robust APIs and server logic using Node.js and Express.",
  Database: "Designing and managing data schemas with MongoDB and SQL.",
  Languages: "Writing clean, efficient code across multiple paradigms.",
  "AI & Tools": "Leveraging AI APIs and modern tools to enhance productivity.",
  "Dev Tools": "Using standard industry tools for version control and deployment.",
};

export function Skills() {
  return (
    <section id="skills" className="py-24 bg-surface/50">
      <div className="section-shell">
        <SectionHeading 
          eyebrow="Toolkit" 
          title="The tools I use." 
          description="A selection of technologies I reach for to solve problems."
        />
        
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group) => (
            <div 
              key={group.title} 
              className="group p-8 rounded-3xl bg-surface border border-muted/10 hover:border-accent/30 transition-all duration-300 hover:shadow-soft-dark hover:-translate-y-1"
            >
              <div className="flex items-center gap-4 mb-6">
                <span className="p-3 rounded-2xl bg-muted/5 text-muted group-hover:text-accent group-hover:bg-accent/10 transition-colors">
                  {groupIcons[group.title] ?? <WrenchIcon className="h-6 w-6" />}
                </span>
                <h3 className="text-xl font-medium text-foreground">{group.title}</h3>
              </div>
              <p className="text-muted text-sm leading-relaxed mb-6">
                {groupDescriptions[group.title] || "Various tools and libraries."}
              </p>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span 
                    key={item} 
                    className="px-3 py-1 text-xs font-medium rounded-full bg-muted/10 text-foreground"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
