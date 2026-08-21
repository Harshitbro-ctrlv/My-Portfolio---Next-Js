"use client";

import { Reveal } from "@/components/ui/motion";

export function About() {
  return (
    <section id="about" className="py-20 sm:py-28 content-auto">
      <div className="section-shell">
        <div className="max-w-2xl">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-accent mb-4">
              About
            </p>
            <h2 className="text-display-sm font-light tracking-tight text-foreground sm:text-display-md mb-8 text-balance">
              Building software that feels deliberate.
            </h2>
            <p className="text-body-lg text-muted leading-relaxed mb-12 max-w-prose">
              BCA student at National PG College, Lucknow. Full-stack developer focused on the MERN stack — MongoDB, Express, React, and Node.js — with a growing interest in AI-assisted development workflows.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="space-y-8 border-t border-subtle pt-8">
              <div>
                <h3 className="text-heading-sm font-medium text-foreground mb-3">Philosophy</h3>
                <p className="text-body-md text-muted leading-relaxed max-w-prose">
                  The best products are built in quiet hours. When distractions fade, only the problem and the solution remain. I prioritize clarity over cleverness, performance over spectacle, and respect the user&apos;s time above all.
                </p>
              </div>
              <div>
                <h3 className="text-heading-sm font-medium text-foreground mb-3">Current Focus</h3>
                <ul className="space-y-3 text-body-md text-muted sm:text-body-lg">
                  <li className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                    Scaling full-stack React applications with Next.js App Router
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                    Type-safe APIs with tRPC and Zod validation
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                    AI-assisted development: LLM integration, prompt engineering, tooling
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                    Database optimization: MongoDB aggregation, SQL query performance
                  </li>
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}