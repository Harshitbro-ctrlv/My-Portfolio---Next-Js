"use client";

import { useEffect, useState } from "react";
import { CommandPalette } from "@/features/command-palette/command-palette";
import { SiteNav } from "@/components/navigation/site-nav";
import { Cursor } from "@/components/ui/cursor";
import { Preloader } from "@/components/ui/preloader";
import { useDeviceCapabilities } from "@/hooks/use-device-capabilities";
import { ScrollManagerProvider } from "@/components/scroll-manager";
import { ScrollRestoration } from "@/components/scroll-restoration";
import { LenisProvider } from "@/components/lenis-context";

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
        <ScrollRestoration />
        <Preloader />
        <Cursor />

        <a
          href="#main-content"
          className="btn-primary sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-modal"
        >
          Skip to content
        </a>

        <SiteNav onOpenPalette={() => setPaletteOpen(true)} />

        {/* Texture layers: one fixed grain sheet and the column guides. */}
        <div aria-hidden className="grid-guides" />
        <div aria-hidden className="grain" />

        <main id="main-content" className="relative">
          {children}
        </main>

        <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} />
      </ScrollManagerProvider>
    </LenisProvider>
  );
}
