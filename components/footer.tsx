"use client";

import Link from "next/link";
import { profile } from "@/lib/profile";
import { footerMeta, contactLinks } from "@/lib/site-content";
import { HOME_ROUTE, navRoutes } from "@/lib/navigation";
import { useScrollTo } from "@/hooks/use-scroll-to";
import { ArrowUpRight } from "@/components/ui/arrow-up-right";

/**
 * Global footer, mounted once in `SiteShell`.
 *
 * Now that the site is multi-page it carries a real secondary nav — every route
 * reachable from the bottom of any page, without going back to the header.
 */
export function Footer() {
  const scrollTo = useScrollTo();

  return (
    <footer className="border-t border-glass-border-subtle bg-glass-bg-subtle/40 backdrop-blur-md py-12 md:py-16">
      <div className="shell">
        <div className="grid gap-10 md:grid-cols-12 md:gap-x-10">
          <div className="md:col-span-4">
            <Link href={HOME_ROUTE} className="meta inline-block text-fg">
              HM<span className="text-accent">.</span>
            </Link>
            <p className="mt-3 text-sm text-fg-soft">{profile.name}</p>
            <p className="meta-sm mt-1 text-faint">Full-stack developer — Lucknow, IN</p>
            <a href={`mailto:${profile.email}`} className="meta-sm link-swipe mt-4 inline-block text-muted">
              {profile.email}
            </a>
          </div>

          <nav aria-label="Footer — pages" className="md:col-span-4">
            <p className="meta-sm text-faint">Pages</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2">
              <li>
                <Link href={HOME_ROUTE} className="meta-sm link-swipe text-fg-soft">
                  Home
                </Link>
              </li>
              {navRoutes.map((route) => (
                <li key={route.href}>
                  <Link href={route.href} className="meta-sm link-swipe text-fg-soft">
                    {route.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Footer — elsewhere" className="md:col-span-3 md:col-start-10">
            <p className="meta-sm text-faint">Elsewhere</p>
            <ul className="mt-4 space-y-2">
              {contactLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="meta-sm link-swipe inline-flex items-center gap-1 text-fg-soft"
                  >
                    {link.label}
                    <ArrowUpRight />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-5 border-t border-line-soft pt-6 md:flex-row md:items-end md:justify-between">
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
            className="meta-sm group self-start rounded-full border border-glass-border-subtle bg-glass-bg-subtle px-3 py-1.5 text-faint transition-all hover:border-accent hover:text-accent md:self-end"
          >
            Back to top
            <span aria-hidden className="ml-2 inline-block transition-transform group-hover:-translate-y-0.5">
              ↑
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
