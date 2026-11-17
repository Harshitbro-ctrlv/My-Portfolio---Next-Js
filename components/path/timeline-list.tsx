"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { TimelineItem } from "@/types/profile";
import { cn } from "@/lib/utils";

/**
 * The journey as a set of disclosures rather than a decorated vertical line:
 * period and role are always readable, detail opens on demand.
 */
export function TimelineList({ items, idPrefix }: { items: TimelineItem[]; idPrefix: string }) {
  const [open, setOpen] = useState<number | null>(0);
  const reduced = useReducedMotion();

  return (
    <ol className="border-t border-line">
      {items.map((item, index) => {
        const isOpen = open === index;
        const panelId = `${idPrefix}-detail-${index}`;
        const buttonId = `${idPrefix}-summary-${index}`;

        return (
          <li
            key={`${item.title}-${item.period}`}
            className={cn(
              "transition-all duration-300",
              isOpen
                ? "glass-card my-3 rounded-2xl border border-glass-border p-5 sm:p-6"
                : "border-b border-line-soft py-2"
            )}
          >
            <button
              id={buttonId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpen(isOpen ? null : index)}
              className="group grid w-full grid-cols-[1fr_auto] items-baseline gap-x-4 py-3 text-left sm:grid-cols-[8.5rem_1fr_auto]"
            >
              <span
                className={cn(
                  "meta-sm order-2 transition-colors sm:order-none sm:pt-1.5",
                  isOpen ? "text-accent font-semibold" : "text-faint"
                )}
              >
                {item.period}
              </span>

              <span className="order-1 col-span-2 sm:order-none sm:col-span-1">
                <span className="display block text-[clamp(1.35rem,3.6vw,2.05rem)] text-fg group-hover:text-accent transition-colors">
                  {item.title}
                </span>
                <span className="mt-1 block text-sm text-muted">{item.organization}</span>
              </span>

              <span
                aria-hidden
                className={cn(
                  "order-3 self-center text-lg leading-none text-faint transition-transform duration-300 sm:order-none",
                  isOpen ? "rotate-45 text-accent" : "rotate-0"
                )}
              >
                +
              </span>
            </button>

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
                  <div className="pt-2 pb-4 sm:pl-[8.5rem]">
                    <p className="max-w-[62ch] text-sm leading-relaxed text-muted">{item.description}</p>
                    {item.tags?.length ? (
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {item.tags.map((tag) => (
                          <li key={tag} className="glass-badge meta-sm text-faint">
                            {tag}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ol>
  );
}
