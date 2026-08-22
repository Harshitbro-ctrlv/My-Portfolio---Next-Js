"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { profile, socialLinks } from "@/lib/profile";
import { sections } from "@/lib/site-content";
import { cn } from "@/lib/utils";
import { useActiveSection } from "@/hooks/use-active-section";
import { useScrollTo } from "@/hooks/use-scroll-to";
import { useScrollLock } from "@/hooks/use-scroll-lock";
import { useFocusTrap } from "@/hooks/use-focus-trap";
import { useScroll } from "@/components/scroll-manager";
import { useLenis } from "@/components/lenis-context";
import { ThemeToggle } from "@/components/navigation/theme-toggle";

const NAV_HEIGHT = 64;

export function SiteNav({ onOpenPalette }: { onOpenPalette: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [overHero, setOverHero] = useState(true);
  const [scrolled, setScrolled] = useState(false);

  const progressRef = useRef<HTMLDivElement>(null);
  const heroHeightRef = useRef(0);
  const panelRef = useRef<HTMLDivElement>(null);

  const { subscribe } = useScroll();
  const scrollTo = useScrollTo();
  const lenis = useLenis();
  const reduced = useReducedMotion();

  const sectionIds = useMemo(() => sections.map((section) => section.id), []);
  const active = useActiveSection(sectionIds);

  // The nav sits on top of the hero artwork for the whole frame sequence, so
  // its palette has to flip once the hero has scrolled past.
  useEffect(() => {
    const measure = () => {
      heroHeightRef.current = document.getElementById("hero")?.offsetHeight ?? 0;
    };

    measure();
    window.addEventListener("resize", measure, { passive: true });
    return () => window.removeEventListener("resize", measure);
  }, []);

  useEffect(() => {
    return subscribe((state) => {
      // Progress line is written straight to the node: this callback runs on
      // every scroll frame and must not re-render the tree.
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${state.scrollProgress})`;
      }

      const nextOverHero = state.scrollY < Math.max(0, heroHeightRef.current - NAV_HEIGHT);
      setOverHero((previous) => (previous === nextOverHero ? previous : nextOverHero));

      const nextScrolled = state.scrollY > 8;
      setScrolled((previous) => (previous === nextScrolled ? previous : nextScrolled));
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

  // CSS hides the overlay from `lg` up, so widening the window while it is open
  // would leave the page locked with no visible way to close it.
  useEffect(() => {
    if (!menuOpen) return;

    const query = window.matchMedia("(min-width: 1024px)");
    const close = () => {
      if (query.matches) setMenuOpen(false);
    };

    close();
    query.addEventListener("change", close);
    return () => query.removeEventListener("change", close);
  }, [menuOpen]);

  // Jumps requested from the mobile index. The scroll cannot run inside the
  // click handler — the page is still locked at that point and the browser
  // discards it — so it waits for the commit that releases the lock.
  const pendingRef = useRef<string | null>(null);

  useEffect(() => {
    if (menuOpen) return;

    const pending = pendingRef.current;
    if (!pending) return;

    pendingRef.current = null;
    scrollTo(pending);
  }, [menuOpen, scrollTo]);

  const go = (id: string) => {
    if (menuOpen) {
      pendingRef.current = id;
      setMenuOpen(false);
      return;
    }

    scrollTo(id);
  };

  const onMedia = overHero && !menuOpen;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-nav transition-colors duration-500",
          onMedia ? "text-[#f5f3ee]" : "text-fg",
          !onMedia && scrolled ? "border-b border-line bg-bg/85 backdrop-blur-md" : "border-b border-transparent"
        )}
      >
        <div className="shell flex h-16 items-center justify-between gap-6">
          {/* Monogram */}
          <button
            type="button"
            onClick={() => go("top")}
            className="meta flex items-baseline gap-1 tracking-[0.22em] transition-opacity hover:opacity-70"
            aria-label={`${profile.name} — back to top`}
          >
            HM
            <span aria-hidden className="text-accent">
              .
            </span>
          </button>

          {/* Index */}
          <nav aria-label="Sections" className="hidden items-center gap-7 lg:flex">
            <span className="meta-sm opacity-40">Index</span>
            {sections.map((section) => {
              const isActive = active === section.id;
              return (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => go(section.id)}
                  aria-current={isActive ? "true" : undefined}
                  className="meta group flex items-baseline gap-1.5"
                >
                  <span className={cn("transition-colors", isActive ? "text-accent" : "opacity-40")}>
                    {section.index}
                  </span>
                  <span
                    className={cn(
                      "transition-opacity",
                      isActive ? "opacity-100" : "opacity-60 group-hover:opacity-100"
                    )}
                  >
                    {section.label}
                  </span>
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-4 sm:gap-5">
            <button
              type="button"
              onClick={onOpenPalette}
              className="meta-sm hidden items-center gap-1.5 opacity-50 transition-opacity hover:opacity-100 md:inline-flex"
              aria-label="Open command palette"
            >
              <span aria-hidden>⌘</span>K
            </button>

            <ThemeToggle />

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              className="meta -mr-1 px-1 py-2 lg:hidden"
              aria-expanded={menuOpen}
              aria-controls="section-index"
            >
              {menuOpen ? "Close" : "Index"}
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
            id="section-index"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Section index"
            className="fixed inset-0 z-modal flex flex-col bg-bg lg:hidden"
            initial={reduced ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
            animate={reduced ? { opacity: 1 } : { clipPath: "inset(0 0 0% 0)" }}
            exit={reduced ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: reduced ? 0.15 : 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="shell flex h-16 shrink-0 items-center justify-between">
              <span className="meta">HM<span className="text-accent">.</span></span>
              <button type="button" onClick={() => setMenuOpen(false)} className="meta px-1 py-2">
                Close
              </button>
            </div>

            <nav aria-label="Sections" className="shell flex flex-1 flex-col justify-center">
              {sections.map((section) => (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => go(section.id)}
                  className="group flex items-baseline gap-4 border-b border-line-soft py-4 text-left"
                >
                  <span className="meta-sm w-6 shrink-0 text-accent">{section.index}</span>
                  <span className="display text-[clamp(2rem,10vw,3.25rem)] text-fg">
                    {section.label}
                  </span>
                  <span
                    aria-hidden
                    className="ml-auto self-center text-faint transition-transform group-hover:translate-x-1"
                  >
                    →
                  </span>
                </button>
              ))}
            </nav>

            <div className="shell shrink-0 space-y-4 pb-10 pt-6">
              <a
                href={`mailto:${profile.email}`}
                className="meta block text-fg"
              >
                <span className="link-swipe">{profile.email}</span>
              </a>
              <div className="flex flex-wrap gap-x-5 gap-y-2">
                {socialLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="meta-sm text-muted"
                  >
                    {link.label} ↗
                  </a>
                ))}
                <a
                  href={profile.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="meta-sm text-muted"
                >
                  Résumé ↗
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
