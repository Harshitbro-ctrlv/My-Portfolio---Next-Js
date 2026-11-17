"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { CasePanel } from "@/lib/site-content";
import { cn } from "@/lib/utils";

/**
 * The case study, folded away. Everything is in the DOM as a labelled
 * disclosure, so the detail is available to keyboard and assistive tech
 * without the section turning into a wall of prose.
 */
export function CasePanels({ panels, slug }: { panels: CasePanel[]; slug: string }) {
  const [open, setOpen] = useState<string | null>(panels[0]?.label ?? null);
  const reduced = useReducedMotion();

  return (
    <div className="border-t border-line">
      {panels.map((panel, index) => {
        const isOpen = open === panel.label;
        const panelId = `${slug}-panel-${index}`;
        const buttonId = `${slug}-tab-${index}`;

        return (
          <div
            key={panel.label}
            className={cn(
              "transition-all duration-300",
              isOpen ? "glass-card my-2 rounded-xl border border-glass-border px-4 py-1" : "border-b border-line-soft"
            )}
          >
            <h4>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : panel.label)}
                className="flex w-full items-center gap-4 py-3.5 text-left"
              >
                <span className="meta-sm w-6 shrink-0 text-faint">{String(index + 1).padStart(2, "0")}</span>
                <span
                  className={cn(
                    "meta transition-colors duration-200",
                    isOpen ? "text-accent font-semibold" : "text-fg-soft hover:text-fg"
                  )}
                >
                  {panel.label}
                </span>
                <span
                  aria-hidden
                  className={cn(
                    "ml-auto text-lg leading-none text-faint transition-transform duration-300",
                    isOpen ? "rotate-45 text-accent" : "rotate-0"
                  )}
                >
                  +
                </span>
              </button>
            </h4>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  animate={reduced ? { opacity: 1 } : { height: "auto", opacity: 1 }}
                  exit={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={{ duration: reduced ? 0.15 : 0.42, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className="pb-6 pl-10 pr-2">
                    {panel.body ? (
                      <p className="max-w-[62ch] text-sm leading-relaxed text-muted">{panel.body}</p>
                    ) : null}

                    {panel.items ? (
                      <ul className="max-w-[68ch] space-y-2.5">
                        {panel.items.map((item) => (
                          <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted">
                            <span aria-hidden className="pt-[0.35rem] text-accent">
                              <span className="block h-px w-3 bg-current" />
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
