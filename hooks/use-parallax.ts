"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { useScroll } from "@/components/scroll-manager";
import { useDeviceCapabilities } from "@/hooks/use-device-capabilities";

/**
 * Writes a small vertical offset straight to a node as it crosses the
 * viewport. Layout is measured on mount and resize only — the scroll callback
 * does arithmetic and one style write, never a layout read.
 */
export function useParallax<T extends HTMLElement>(strength = 36) {
  const ref = useRef<T>(null);
  const boundsRef = useRef({ start: 0, span: 1 });

  const { subscribe } = useScroll();
  const prefersReducedMotion = useReducedMotion();
  const { isLowEnd, isMobile } = useDeviceCapabilities();

  const enabled = !prefersReducedMotion && !isLowEnd && !isMobile;

  useEffect(() => {
    const node = ref.current;
    if (!node || !enabled) return;

    const measure = () => {
      const rect = node.getBoundingClientRect();
      const top = rect.top + window.scrollY;
      const viewport = window.innerHeight;
      boundsRef.current = {
        start: top - viewport,
        span: Math.max(1, rect.height + viewport),
      };
    };

    measure();
    window.addEventListener("resize", measure, { passive: true });

    const unsubscribe = subscribe((state) => {
      const { start, span } = boundsRef.current;
      const ratio = Math.min(1, Math.max(0, (state.scrollY - start) / span));
      const offset = (ratio - 0.5) * 2 * strength;
      node.style.transform = `translate3d(0, ${offset.toFixed(2)}px, 0)`;
    });

    return () => {
      window.removeEventListener("resize", measure);
      unsubscribe();
      node.style.transform = "";
    };
  }, [enabled, strength, subscribe]);

  return ref;
}
