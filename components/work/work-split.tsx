"use client";

import type { WorkItem } from "@/lib/site-content";
import { LineReveal, Reveal } from "@/components/ui/motion";
import { CasePanels } from "@/components/work/case-panels";
import { WorkPlate } from "@/components/work/work-plate";
import { WorkLinks, WorkMeta } from "@/components/work/work-links";
import { ArrowUpRight } from "@/components/ui/arrow-up-right";

/**
 * 03 — square plate on the right, copy on the left, and the title set last so
 * it lands underneath the image and pulls the block back together.
 */
export function WorkSplit({ item }: { item: WorkItem }) {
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

      <div className="mt-8 grid gap-x-10 gap-y-8 md:mt-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-5 lg:pt-6">
          <p className="prose-lead max-w-[44ch] text-fg-soft">{item.summary}</p>
          <WorkMeta item={item} className="mt-8 flex-col items-start gap-y-3" />
          <WorkLinks item={item} className="mt-6" />
        </Reveal>

        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor-label={item.live ? "Open" : "Code"}
          className="relative block focus-visible:outline-offset-8 lg:col-span-6 lg:col-start-7"
        >
          <WorkPlate
            src={item.image}
            alt={`${item.title} — project preview`}
            aspect="aspect-[4/3] lg:aspect-square"
            sizes="(min-width: 1024px) 50vw, 100vw"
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
      </div>

      {/* Title arrives after the image, tucked up under it. */}
      <LineReveal
        as="h3"
        lines={item.titleLines}
        className="display relative z-10 mt-6 text-[clamp(2.4rem,8.4vw,5.5rem)] text-fg transition-colors duration-300 group-hover:text-accent lg:-mt-10 lg:max-w-[62%]"
      />

      <Reveal className="mt-10 md:mt-14 lg:max-w-[62%]">
        <CasePanels panels={item.panels} slug={item.slug} />
      </Reveal>
    </article>
  );
}
