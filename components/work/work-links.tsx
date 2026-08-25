import Link from "next/link";
import type { WorkItem } from "@/lib/site-content";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "@/components/ui/arrow-up-right";

/** Only ever renders links that actually resolve — no placeholder demos. */
export function WorkLinks({ item, className }: { item: WorkItem; className?: string }) {
  return (
    <div className={cn("flex flex-wrap items-center gap-x-6 gap-y-3", className)}>
      <Link
        href={`/projects/${item.slug}`}
        data-cursor-label="Read"
        className="meta link-swipe text-fg"
      >
        Case study →
      </Link>
      {item.live ? (
        <a
          href={item.live}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor-label="Open"
          className="meta link-swipe inline-flex items-center gap-1 text-muted"
        >
          Live site
          <ArrowUpRight />
        </a>
      ) : null}
      <a
        href={item.repo}
        target="_blank"
        rel="noopener noreferrer"
        data-cursor-label="Code"
          className="meta link-swipe inline-flex items-center gap-1 text-muted"
        >
          Source
          <ArrowUpRight />
        </a>
    </div>
  );
}

/** Project number / category / year, set as one metadata line. */
export function WorkMeta({ item, className }: { item: WorkItem; className?: string }) {
  return (
    <dl className={cn("flex flex-wrap items-baseline gap-x-6 gap-y-2", className)}>
      <div className="flex items-baseline gap-2">
        <dt className="meta-sm text-faint">Cat</dt>
        <dd className="meta text-fg-soft">{item.category}</dd>
      </div>
      <div className="flex items-baseline gap-2">
        <dt className="meta-sm text-faint">Year</dt>
        <dd className="meta text-fg-soft">{item.year}</dd>
      </div>
      <div className="flex items-baseline gap-2">
        <dt className="meta-sm text-faint">Stack</dt>
        <dd className="meta text-fg-soft">{item.technologies.join(" · ")}</dd>
      </div>
    </dl>
  );
}
