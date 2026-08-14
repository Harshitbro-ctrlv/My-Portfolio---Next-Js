"use client";

import { education, experience } from "@/lib/profile";
import { Timeline } from "@/components/ui/timeline";
import { Reveal } from "@/components/ui/motion";

export function ExperienceEducation() {
  return (
    <>
      <section id="experience" className="py-20 sm:py-28">
        <div className="section-shell">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-accent mb-4">
              Experience
            </p>
            <h2 className="text-display-sm font-light tracking-tight text-foreground sm:text-display-md text-balance">
              Work shaped around clear execution.
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <Timeline items={experience} type="experience" />
          </Reveal>
        </div>
      </section>
      
      <section id="education" className="py-20 sm:py-28 bg-surface-secondary/30">
        <div className="section-shell">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-accent mb-4">
              Education
            </p>
            <h2 className="text-display-sm font-light tracking-tight text-foreground sm:text-display-md text-balance">
              Academic foundation for practical engineering.
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <Timeline items={education} type="education" />
          </Reveal>
        </div>
      </section>
    </>
  );
}