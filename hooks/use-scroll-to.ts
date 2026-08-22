"use client";

import { useCallback } from "react";
import { useLenis } from "@/components/lenis-context";

/** Height of the fixed nav bar, so anchors don't land underneath it. */
export const NAV_OFFSET = 72;

export function useScrollTo() {
  const lenis = useLenis();

  return useCallback(
    (id: string) => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const target = id.replace("#", "");

      if (!target || target === "hero" || target === "top") {
        if (lenis) lenis.scrollTo(0, { immediate: reduced });
        else window.scrollTo({ top: 0, behavior: reduced ? "instant" : "smooth" });
        return;
      }

      const element = document.getElementById(target);
      if (!element) return;

      if (lenis) {
        lenis.scrollTo(element, { offset: -NAV_OFFSET, immediate: reduced });
        return;
      }

      window.scrollTo({
        top: element.getBoundingClientRect().top + window.scrollY - NAV_OFFSET,
        behavior: reduced ? "instant" : "smooth",
      });
    },
    [lenis]
  );
}
