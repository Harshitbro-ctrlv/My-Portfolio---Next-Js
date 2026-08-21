"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { CommandPalette } from "@/features/command-palette/command-palette";
import { Navbar } from "@/components/navbar";
import { ScrollToTopButton } from "@/components/scroll-to-top";
import { useDeviceCapabilities } from "@/hooks/use-device-capabilities";
import { ScrollManagerProvider, useScrollProgress } from "@/components/scroll-manager";
import { LenisProvider } from "@/components/lenis-context";

function ScrollProgressIndicator() {
  const scrollProgress = useScrollProgress();
  const prefersReducedMotion = useReducedMotion();
  const { isLowEnd, isMobile } = useDeviceCapabilities();

  const shouldAnimateScroll = !prefersReducedMotion && !isLowEnd && !isMobile;

  if (!shouldAnimateScroll) return null;

  return (
    <div
      aria-hidden
      className="fixed left-0 top-0 z-[90] h-0.5 w-full origin-left pointer-events-none scroll-progress-bar"
      style={{
        transformOrigin: "left center",
        transform: `scaleX(${scrollProgress})`,
        background: "var(--accent)",
        willChange: "transform",
        transition: "transform 0.1s linear",
      }}
    />
  );
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  const [paletteOpen, setPaletteOpen] = useState(false);

  const { isLowEnd } = useDeviceCapabilities();

  useEffect(() => {
    document.documentElement.toggleAttribute("data-low-end", isLowEnd);
  }, [isLowEnd]);

  useEffect(() => {
    const previous = window.history.scrollRestoration;

    window.history.scrollRestoration = "manual";

    const key = `portfolio-scroll:${window.location.pathname}`;

    const restore = () => {
      if (window.location.hash) return;

      const y = Number(sessionStorage.getItem(key) ?? 0);

      requestAnimationFrame(() => {
        window.scrollTo({
          top: y,
          behavior: "instant",
        });
      });
    };

    const persist = () => {
      sessionStorage.setItem(key, String(window.scrollY));
    };

    restore();

    window.addEventListener("pagehide", persist);

    return () => {
      persist();
      window.history.scrollRestoration = previous;
      window.removeEventListener("pagehide", persist);
    };
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (
        (event.ctrlKey || event.metaKey) &&
        event.key.toLowerCase() === "k"
      ) {
        event.preventDefault();
        setPaletteOpen((open) => !open);
      }
    };

    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <LenisProvider>
      <ScrollManagerProvider>
        <ScrollProgressIndicator />

        <Navbar />

        <main id="main-content">
          {children}
        </main>

        <CommandPalette
          open={paletteOpen}
          onOpenChange={setPaletteOpen}
        />

        <ScrollToTopButton />
      </ScrollManagerProvider>
    </LenisProvider>
  );
}