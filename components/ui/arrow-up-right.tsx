import { cn } from "@/lib/utils";

/**
 * Minimal diagonal external-link arrow. Used instead of the "↗" character,
 * which renders as emoji on many mobile platforms.
 */
export function ArrowUpRight({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("inline-block h-[0.85em] w-[0.85em] shrink-0 align-[-0.05em]", className)}
    >
      <path d="M2.75 9.25 9.25 2.75" />
      <path d="M3.75 2.75h5.5v5.5" />
    </svg>
  );
}
