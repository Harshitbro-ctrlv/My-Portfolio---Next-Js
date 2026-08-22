"use client";

import { useEffect, useRef } from "react";
import { useLenis } from "@/components/lenis-context";

const storageKey = () => `portfolio-scroll:${window.location.pathname}`;

/**
 * Returns the reader to where they were on reload.
 *
 * This has to live inside the Lenis provider: Lenis keeps its own scroll
 * target and rewrites the document position every frame, so a raw
 * `window.scrollTo` made behind its back gets dragged straight back.
 */
export function ScrollRestoration() {
  const lenis = useLenis();
  const restoredRef = useRef(false);

  // Remember the position, and stop the browser from restoring it itself.
  useEffect(() => {
    const previous = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";

    const persist = () => {
      sessionStorage.setItem(storageKey(), String(Math.round(window.scrollY)));
    };

    window.addEventListener("pagehide", persist);

    return () => {
      persist();
      window.history.scrollRestoration = previous;
      window.removeEventListener("pagehide", persist);
    };
  }, []);

  useEffect(() => {
    if (restoredRef.current) return;

    // Lenis only mounts for pointer-and-motion devices. When it is coming,
    // wait for the instance rather than racing it.
    const lenisExpected =
      window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (lenisExpected && !lenis) return;

    restoredRef.current = true;

    // An anchor in the URL always wins over the remembered position.
    if (window.location.hash) return;

    const y = Number(sessionStorage.getItem(storageKey()) ?? 0);
    if (!Number.isFinite(y) || y <= 0) return;

    if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
    else window.scrollTo({ top: y, behavior: "instant" });
  }, [lenis]);

  return null;
}
