import Link from "next/link";
import { Reveal } from "@/components/ui/motion";

export function PreviewHeader({
  label,
  href,
  cta
}: {
  label: string;
  href: string;
  /** Link text, e.g. "All projects". */
  cta: string;
}) {
  return (
    <Reveal>
      <div className="flex items-baseline justify-between gap-4 border-t border-line pt-4">
        <p className="meta text-fg">{label}</p>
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
