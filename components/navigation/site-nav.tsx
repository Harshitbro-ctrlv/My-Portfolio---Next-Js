"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { profile, socialLinks } from "@/lib/profile";
import { HOME_ROUTE, isRouteActive, navRoutes } from "@/lib/navigation";
import { cn } from "@/lib/utils";
import { useScrollLock } from "@/hooks/use-scroll-lock";
import { useFocusTrap } from "@/hooks/use-focus-trap";
import { useScroll } from "@/components/scroll-manager";
import { useLenis } from "@/components/lenis-context";
import { ThemeToggle } from "@/components/navigation/theme-toggle";
import { ArrowUpRight } from "@/components/ui/arrow-up-right";

/**
 * The site header. One instance, mounted by the layout, shared by every route.
 *
 * Every destination is a real `<Link>` to a real route — same tab, client-side
 * transition, working back/forward. Nothing here scrolls to an anchor.
 */
export function SiteNav({ onOpenPalette }: { onOpenPalette: () => void }) {
  const pathname = usePathname();
  const isHome = pathname === HOME_ROUTE;

  const [menuOpen, setMenuOpen] = useState(false);

  const progressRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const { subscribe } = useScroll();
  const lenis = useLenis();
  const reduced = useReducedMotion();

  // Close the overlay whenever a navigation lands.
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    return subscribe((state) => {
      // Progress line is written straight to the node: this callback runs on
      // every scroll frame and must not re-render the tree.
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${state.scrollProgress})`;
      }
    });
  }, [subscribe]);

  // Lock the page while the mobile index is open.
  useScrollLock(menuOpen);
  useFocusTrap(panelRef, menuOpen);

  useEffect(() => {
    if (!menuOpen) return;

    lenis?.stop();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);

    return () => {
      lenis?.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen, lenis]);

  // CSS hides the overlay from `xl` up, so widening the window while it is open
  // would leave the page locked with no visible way to close it.
  useEffect(() => {
    if (!menuOpen) return;

    const query = window.matchMedia("(min-width: 1280px)");
    const close = () => {
      if (query.matches) setMenuOpen(false);
    };

    close();
    query.addEventListener("change", close);
    return () => query.removeEventListener("change", close);
  }, [menuOpen]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-nav border-b border-line bg-bg text-fg">
        <div className="shell flex h-16 items-center justify-between gap-6">
          {/* Monogram — home is a route like any other. */}
          <Link
            href={HOME_ROUTE}
            className="inline-flex min-h-11 items-center text-2xl font-semibold tracking-tighter"
            aria-label={`${profile.name} — home`}
            aria-current={isHome ? "page" : undefined}
          >
            HM
            <span aria-hidden className="text-accent">
              .
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-1 xl:flex">
            {[{ label: "Home", href: HOME_ROUTE }, ...navRoutes].map((route) => {
              const selected = isRouteActive(pathname, route.href);
              return (
                <Link
                  key={route.href}
                  href={route.href}
                  aria-current={selected ? "page" : undefined}
                  className={cn(
                    "rounded-full px-3 py-2 text-sm transition-colors",
                    selected ? "bg-accent-soft font-medium text-accent" : "text-muted hover:text-fg"
                  )}
                >
                  {route.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={onOpenPalette}
              className="meta-sm hidden min-h-11 items-center gap-1.5 rounded-full border border-glass-border-subtle bg-glass-bg-subtle px-2.5 py-1 text-fg/70 shadow-sm backdrop-blur-md transition-colors hover:border-accent hover:text-accent md:inline-flex"
              aria-label="Open command palette"
            >
              <span aria-hidden className="text-xs">
                ⌘
              </span>
              K
            </button>

            <ThemeToggle />

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              className="meta min-h-11 -mr-1 rounded-full border border-glass-border-subtle bg-glass-bg-subtle px-3 py-1.5 text-xs text-fg/80 backdrop-blur-md transition-colors hover:text-fg xl:hidden"
              aria-expanded={menuOpen}
              aria-controls="site-index"
            >
              {menuOpen ? "Close" : "Menu"}
            </button>
          </div>
        </div>

        {/* Reading progress — the nav's own bottom rule. */}
        <div
          aria-hidden
          ref={progressRef}
          className="h-px w-full origin-left bg-accent"
          style={{ transform: "scaleX(0)" }}
        />
      </header>

      {/* Mobile / tablet index */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="site-index"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site index"
            className="fixed inset-0 z-modal flex flex-col overflow-y-auto overscroll-contain bg-bg xl:hidden"
            initial={{ opacity: 0, y: reduced ? 0 : -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduced ? 0 : -4 }}
            transition={{ duration: reduced ? 0 : 0.18, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="shell flex h-16 shrink-0 items-center justify-between">
              <span className="meta">
                HM<span className="text-accent">.</span>
              </span>
              <button type="button" onClick={() => setMenuOpen(false)} className="meta px-1 py-2">
                Close
              </button>
            </div>

            <nav aria-label="Primary" className="shell flex flex-1 flex-col justify-center py-6">
              {[{ index: "00", label: "Home", href: HOME_ROUTE }, ...navRoutes].map((route) => {
                const isActive = isRouteActive(pathname, route.href);
                return (
                  <Link
                    key={route.href}
                    href={route.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={isActive ? "page" : undefined}
                    className="group flex items-baseline gap-4 border-b border-line-soft py-3 text-left"
                  >
                    <span className="meta-sm w-6 shrink-0 text-accent">{route.index}</span>
                    <span
                      className={cn("display text-[clamp(1.75rem,8.5vw,3rem)]", isActive ? "text-accent" : "text-fg")}
                    >
                      {route.label}
                    </span>
                    <span
                      aria-hidden
                      className="ml-auto self-center text-faint transition-transform group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </Link>
                );
              })}
            </nav>

            <div className="shell shrink-0 space-y-4 pb-10 pt-6">
              <a href={`mailto:${profile.email}`} className="meta block text-fg">
                <span className="link-swipe">{profile.email}</span>
              </a>
              <div className="flex flex-wrap gap-x-5 gap-y-2">
                {socialLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="meta-sm inline-flex items-center gap-1 text-muted"
                  >
                    {link.label}
                    <ArrowUpRight />
                  </a>
                ))}
                <a
                  href={profile.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="meta-sm inline-flex items-center gap-1 text-muted"
                >
                  Résumé
                  <ArrowUpRight />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
