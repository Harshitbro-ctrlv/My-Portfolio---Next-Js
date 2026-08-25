"use client";

import type { WorkItem } from "@/lib/site-content";
import { LineReveal, Reveal } from "@/components/ui/motion";
import { CasePanels } from "@/components/work/case-panels";
import { WorkPlate } from "@/components/work/work-plate";
import { WorkLinks, WorkMeta } from "@/components/work/work-links";
import { ArrowUpRight } from "@/components/ui/arrow-up-right";

/**
 * 01 — the anchor project. Full measure, widescreen plate, everything else
 * arranged underneath it in two unequal columns.
 */
export function WorkFeatured({ item }: { item: WorkItem }) {
  const href = item.live ?? item.repo;

  return (
    <article className="group">
      <Reveal>
        <div className="flex items-baseline justify-between gap-4 border-t border-line pt-4">
          <p className="meta text-fg">
            <span className="text-accent">{item.index}</span>
            <span className="px-2 text-faint">/</span>
            Featured
          </p>
          <p className="meta-sm text-faint">{item.year}</p>
        </div>
      </Reveal>

      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        data-cursor-label={item.live ? "Open" : "Code"}
        className="mt-6 block focus-visible:outline-offset-8 md:mt-8"
      >
        <LineReveal
          as="h3"
          lines={item.titleLines}
          className="display text-display-2xl text-fg transition-colors duration-300 group-hover:text-accent"
        />

        <div className="relative mt-6 md:mt-10">
          <WorkPlate
            src={item.image}
            alt={`${item.title} — project preview`}
            aspect="aspect-[4/3] sm:aspect-[16/9]"
            sizes="(min-width: 1440px) 1344px, 100vw"
            strength={44}
          />
          <div aria-hidden className="plate-caption">
            <p className="meta">{item.category}</p>
            <p className="meta-sm inline-flex shrink-0 items-center gap-1">
              View
              <ArrowUpRight />
            </p>
          </div>
        </div>
      </a>

      <div className="mt-8 grid gap-x-10 gap-y-8 md:mt-12 md:grid-cols-12">
        <Reveal className="md:col-span-6">
          <p className="prose-lead max-w-[52ch] text-fg-soft">{item.summary}</p>
        </Reveal>

        <Reveal delay={0.06} className="md:col-span-5 md:col-start-8">
          <WorkMeta item={item} className="flex-col items-start gap-y-3" />
          <WorkLinks item={item} className="mt-6" />
        </Reveal>
      </div>

      <Reveal className="mt-12 md:mt-16">
        <CasePanels panels={item.panels} slug={item.slug} />
      </Reveal>
    </article>
  );
}
