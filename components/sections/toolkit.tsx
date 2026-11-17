"use client";

import { useState } from "react";
import { primaryStack, supportingTools } from "@/lib/site-content";
import { Reveal, SectionHeader } from "@/components/ui/motion";
import { cn } from "@/lib/utils";

/** The `/skills` page body. Owns the page's `<h1>`. */
export function Toolkit() {
  const [active, setActive] = useState(0);

  return (
    <section id="toolkit" className="section relative">
      <div className="shell">
        <SectionHeader index="03" label="Skills" meta="What I reach for" />

        <Reveal className="mt-10 sm:mt-14">
          <h1 className="display max-w-[24ch] text-[clamp(2.1rem,6.4vw,4.5rem)] text-fg">
            Six things I build with, and <span className="display-italic text-accent">what for</span>.
          </h1>
        </Reveal>

        <div className="mt-14 grid gap-x-10 gap-y-12 md:mt-20 md:grid-cols-12">
          {/* Primary stack — the six things I actually build with. */}
          <div className="md:col-span-7">
            <p className="meta text-faint">Primary stack</p>

            <ul className="mt-5">
              {primaryStack.map((entry, index) => {
                const isActive = index === active;
                return (
                  <li key={entry.name} className="border-t border-line-soft last:border-b">
                    <button
                      type="button"
                      onMouseEnter={() => setActive(index)}
                      onFocus={() => setActive(index)}
                      aria-describedby={`stack-note-${index}`}
                      className="group flex w-full items-baseline gap-4 py-3.5 text-left md:py-4"
                    >
                      <span
                        className={cn(
                          "meta-sm w-6 shrink-0 transition-colors",
                          isActive ? "text-accent" : "text-faint"
                        )}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={cn(
                          "display text-[clamp(1.75rem,5.2vw,3.25rem)] transition-opacity duration-300",
                          isActive ? "text-fg opacity-100" : "text-fg opacity-45 md:opacity-35"
                        )}
                      >
                        {entry.name}
                      </span>
                      <span
                        aria-hidden
                        className={cn(
                          "ml-auto hidden self-center text-faint transition-all duration-300 md:block",
                          isActive ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0"
                        )}
                      >
                        ←
                      </span>
                    </button>

                    {/* Below md there is no detail panel to move focus to, so the
                        note lives with its entry. */}
                    <p
                      id={`stack-note-${index}`}
                      className="-mt-1 pb-4 pl-10 text-sm leading-relaxed text-muted md:hidden"
                    >
                      {entry.note}
                    </p>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Detail readout for the hovered entry. */}
          <div className="hidden md:col-span-5 md:col-start-8 md:block">
            <div className="sticky top-28">
              <div className="glass-card rounded-2xl p-6 sm:p-8 border border-glass-border">
                <p className="meta text-faint">Architecture &amp; Usage</p>
                <div className="mt-5 border-t border-glass-border-subtle pt-5">
                  <p className="num text-sm text-accent">
                    {String(active + 1).padStart(2, "0")} / {String(primaryStack.length).padStart(2, "0")}
                  </p>
                  <p className="display mt-3 text-heading-lg text-fg">{primaryStack[active].name}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{primaryStack[active].note}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Everything else, grouped by where it sits in a build. */}
        <Reveal className="mt-16 md:mt-24">
          <p className="meta text-faint">Supporting Ecosystem</p>
          <dl className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {supportingTools.map((group) => (
              <div key={group.title} className="glass-card rounded-2xl p-5 sm:p-6 border border-glass-border">
                <dt className="meta-sm font-semibold text-fg flex items-center justify-between">
                  <span>{group.title}</span>
                  <span className="text-accent text-[10px]">•</span>
                </dt>
                <dd className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="glass-badge text-xs text-muted transition-colors duration-200 hover:text-fg hover:border-accent"
                    >
                      {item}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
