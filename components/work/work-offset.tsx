"use client";

import type { WorkItem } from "@/lib/site-content";
import { LineReveal, Reveal } from "@/components/ui/motion";
import { CasePanels } from "@/components/work/case-panels";
import { WorkPlate } from "@/components/work/work-plate";
import { WorkLinks, WorkMeta } from "@/components/work/work-links";
import { ArrowUpRight } from "@/components/ui/arrow-up-right";

/**
 * 02 — the plate bleeds off the left edge of the grid and sits lower than the
 * copy beside it, so the row reads across rather than down.
 */
export function WorkOffset({ item }: { item: WorkItem }) {
  const href = item.live ?? item.repo;

  return (
    <article className="group">
      <Reveal>
        <div className="flex items-baseline justify-between gap-4 border-t border-line pt-4">
          <p className="meta text-fg">
            <span className="text-accent">{item.index}</span>
            <span className="px-2 text-faint">/</span>
            {item.category}
          </p>
          <p className="meta-sm text-faint">{item.year}</p>
        </div>
      </Reveal>

      <div className="mt-8 grid gap-x-10 gap-y-8 md:mt-10 lg:grid-cols-12">
        {/* Plate first in the source order and in the layout — the image is the
            entry point for this one. */}
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor-label={item.live ? "Open" : "Code"}
          className="relative block focus-visible:outline-offset-8 lg:col-span-7 lg:-ml-14 lg:mt-16 xl:-ml-[4.5rem]"
        >
          <WorkPlate
            src={item.image}
            alt={`${item.title} — project preview`}
            aspect="aspect-[4/3] lg:aspect-[5/6]"
            sizes="(min-width: 1024px) 60vw, 100vw"
            strength={30}
          />
          <div aria-hidden className="plate-caption">
            <p className="meta">{item.technologies.slice(0, 3).join(" · ")}</p>
            <p className="meta-sm inline-flex shrink-0 items-center gap-1">
              View
              <ArrowUpRight />
            </p>
          </div>
        </a>

        <div className="lg:col-span-5 lg:col-start-8">
          <LineReveal
            as="h3"
            lines={item.titleLines}
            className="display text-[clamp(2.4rem,8vw,4.75rem)] text-fg transition-colors duration-300 group-hover:text-accent"
          />

          <Reveal delay={0.06}>
            <p className="prose-lead mt-6 max-w-[46ch] text-fg-soft">{item.summary}</p>
            <WorkMeta item={item} className="mt-8 flex-col items-start gap-y-3" />
            <WorkLinks item={item} className="mt-6" />
          </Reveal>

          <Reveal delay={0.1} className="mt-10">
            <CasePanels panels={item.panels} slug={item.slug} />
          </Reveal>
        </div>
      </div>
    </article>
  );
}
