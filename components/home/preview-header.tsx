import Link from "next/link";
import { Reveal } from "@/components/ui/motion";

/**
 * The header every home preview block shares: the section's index and label on
 * the left, and a real link through to the page that holds the full collection.
 *
 * The home page is a set of openings, not the archive — each of these is the
 * door to its own route.
 */
export function PreviewHeader({
  index,
  label,
  href,
  cta,
}: {
  index: string;
  label: string;
  href: string;
  /** Link text, e.g. "All projects". */
  cta: string;
}) {
  return (
    <Reveal>
      <div className="flex items-baseline justify-between gap-4 border-t border-line pt-4">
        <p className="meta text-fg">
          <span className="text-accent">{index}</span>
          <span className="px-2 text-faint">/</span>
          {label}
        </p>
        <Link
          href={href}
          data-cursor-label="View"
          className="meta-sm link-swipe shrink-0 text-muted transition-colors hover:text-accent"
        >
          {cta} →
        </Link>
      </div>
    </Reveal>
  );
}
