"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import dynamic from "next/dynamic";
import { SiteNav } from "@/components/navigation/site-nav";
import { Cursor } from "@/components/ui/cursor";
import { Footer } from "@/components/footer";
import { useDeviceCapabilities } from "@/hooks/use-device-capabilities";
import { ScrollManagerProvider } from "@/components/scroll-manager";
import { ScrollRestoration } from "@/components/scroll-restoration";
import { LenisProvider, useLenis } from "@/components/lenis-context";

const CommandPalette = dynamic(
  () => import("@/features/command-palette/command-palette").then((mod) => mod.CommandPalette),
  { ssr: false }
);

/**
 * The chrome that outlives navigation.
 *
 * This renders in `app/layout.tsx`, above `template.tsx`, so the nav, cursor,
 * grain, command palette and — importantly — the single Lenis instance survive
 * a route change. Only the page body inside `<main>` is swapped and crossfaded.
 *
 * The Preloader is *not* here. It waits on hero frame-decode events and would
 * sit through its own 5s timeout on every page that has no hero, so it stays
 * mounted by the home route alone.
 */
export function SiteShell({ children }: { children: React.ReactNode }) {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const { isLowEnd } = useDeviceCapabilities();

  useEffect(() => {
    document.documentElement.toggleAttribute("data-low-end", isLowEnd);
  }, [isLowEnd]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen((open) => !open);
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <LenisProvider>
      <ScrollManagerProvider>
        <ShellInner paletteOpen={paletteOpen} onPaletteOpenChange={setPaletteOpen}>
          {children}
        </ShellInner>
      </ScrollManagerProvider>
    </LenisProvider>
  );
}

function ShellInner({
  children,
  paletteOpen,
  onPaletteOpenChange
}: {
  children: React.ReactNode;
  paletteOpen: boolean;
  onPaletteOpenChange: (open: boolean) => void;
}) {
  const pathname = usePathname();
  const lenis = useLenis();
  const previousPath = useRef<string | null>(null);

  /**
   * Land at the top of a newly navigated page.
   *
   * Two reasons this is explicit rather than left to the browser. Next keeps
   * the scroll position across a client transition, and Lenis rewrites the
   * document position every frame — so a bare `window.scrollTo` made behind it
   * is dragged straight back. The first pathname seen is skipped so this never
   * fights `ScrollRestoration` on a reload.
   */
  useEffect(() => {
    if (previousPath.current === null) {
      previousPath.current = pathname;
      return;
    }

    if (previousPath.current === pathname) return;
    previousPath.current = pathname;

    if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, lenis]);

  return (
    <>
      <ScrollRestoration />
      <Cursor />

      <a
        href="#main-content"
        className="btn-primary sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-modal"
      >
        Skip to content
      </a>

      <SiteNav onOpenPalette={() => onPaletteOpenChange(true)} />

      {/* Texture layers: one fixed grain sheet and the column guides. */}
      <div aria-hidden className="grid-guides" />
      <div aria-hidden className="grain" />

      <main id="main-content" className="relative">
        {children}
      </main>

      <Footer />

      <CommandPalette open={paletteOpen} onOpenChange={onPaletteOpenChange} />
    </>
  );
}
