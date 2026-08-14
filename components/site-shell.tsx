"use client";

import Lenis from "lenis";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { CommandPalette } from "@/features/command-palette/command-palette";
import { Navbar } from "@/components/navbar";
import { useDeviceCapabilities } from "@/hooks/use-device-capabilities";

export function SiteShell({ children }: { children: React.ReactNode }) {
  const [paletteOpen, setPaletteOpen] = useState(false);

  const lenisRef = useRef<Lenis | null>(null);

  const prefersReducedMotion = useReducedMotion();
  const { isLowEnd } = useDeviceCapabilities();

  const { scrollYProgress } = useScroll();

  const progress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const supportsDesktopMotion = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;

    if (prefersReducedMotion || !supportsDesktopMotion || isLowEnd) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 0.9,
      anchors: { offset: -72 },
    });

    lenisRef.current = lenis;

    let frame = 0;

    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };

    frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [prefersReducedMotion, isLowEnd]);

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
    <>
      {!isLowEnd && !prefersReducedMotion && (
        <motion.div
          aria-hidden
          className="fixed left-0 top-0 z-[90] h-0.5 w-full origin-left pointer-events-none"
          style={{
            scaleX: progress,
            background: "var(--accent)",
          }}
        />
      )}

      <Navbar />

      <main id="main-content">
        {children}
      </main>

      <CommandPalette
        open={paletteOpen}
        onOpenChange={setPaletteOpen}
      />
    </>
  );
}