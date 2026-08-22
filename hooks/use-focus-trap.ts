"use client";

import { useEffect, type RefObject } from "react";

const FOCUSABLE = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "textarea:not([disabled])",
  "select:not([disabled])",
  '[tabindex]:not([tabindex="-1"])',
].join(", ");

/**
 * Keeps Tab inside an open overlay and hands focus back to whatever opened it.
 *
 * Without this, tabbing out of a modal walks into the page behind it — the
 * content is still in the tab order even though it is visually covered.
 */
export function useFocusTrap(ref: RefObject<HTMLElement | null>, active: boolean) {
  useEffect(() => {
    if (!active) return;

    const container = ref.current;
    const opener = document.activeElement as HTMLElement | null;

    const focusables = () =>
      Array.from(container?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []).filter(
        (item) => item.offsetWidth > 0 || item.offsetHeight > 0
      );

    /* Move focus in from here rather than with `autoFocus` on the markup:
       React applies that during the commit, before this effect runs, so the
       opener would already have been overwritten by the time we read it. */
    if (container && !container.contains(opener)) focusables()[0]?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Tab") return;
      if (!container) return;

      const items = focusables();
      if (items.length === 0) return;

      const first = items[0];
      const last = items[items.length - 1];
      const current = document.activeElement;

      if (!container.contains(current)) {
        // Focus escaped the overlay entirely — pull it back in.
        event.preventDefault();
        first.focus();
      } else if (event.shiftKey && current === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && current === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown, true);

    return () => {
      document.removeEventListener("keydown", onKeyDown, true);
      // Only reclaim focus if the overlay still holds it.
      if (container?.contains(document.activeElement)) opener?.focus();
    };
  }, [ref, active]);
}
