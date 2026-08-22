"use client";

import { profile } from "@/lib/profile";
import { footerMeta } from "@/lib/site-content";
import { useScrollTo } from "@/hooks/use-scroll-to";

export function Footer() {
  const scrollTo = useScrollTo();

  return (
    <footer className="border-t border-line py-8 md:py-10">
      <div className="shell flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="meta text-fg">
            HM<span className="text-accent">.</span>
          </p>
          <p className="mt-2 text-sm text-fg-soft">{profile.name}</p>
          <p className="meta-sm mt-1 text-faint">Full-stack developer — Lucknow, IN</p>
        </div>

        <dl className="flex flex-wrap gap-x-8 gap-y-2">
          {footerMeta.map((entry) => (
            <div key={entry.label}>
              <dt className="meta-sm text-faint">{entry.label}</dt>
              <dd className="meta-sm mt-1 text-fg-soft">{entry.value}</dd>
            </div>
          ))}
        </dl>

        <button
          type="button"
          onClick={() => scrollTo("top")}
          className="meta-sm group self-start text-faint transition-colors hover:text-accent md:self-end"
        >
          Back to top
          <span aria-hidden className="ml-2 inline-block transition-transform group-hover:-translate-y-0.5">
            ↑
          </span>
        </button>
      </div>
    </footer>
  );
}
