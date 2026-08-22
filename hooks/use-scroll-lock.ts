"use client";

import { useEffect } from "react";

/* The lock belongs on the documentElement, not on `body`. `html` carries
   `overflow-x: clip` from the stylesheet, and that stops an `overflow` set on
   `body` from propagating up to the viewport — the page would go on scrolling
   underneath the overlay. */

let holders = 0;
let release: (() => void) | null = null;

function lock() {
  holders += 1;
  if (holders > 1) return;

  const root = document.documentElement;
  const previousOverflow = root.style.overflow;
  const previousPadding = root.style.paddingRight;
  // Stand in for the scrollbar's width so nothing reflows as it disappears.
  const gutter = Math.max(0, Math.min(32, window.innerWidth - root.clientWidth));

  root.style.overflow = "hidden";
  if (gutter > 0) root.style.paddingRight = `${gutter}px`;

  release = () => {
    root.style.overflow = previousOverflow;
    root.style.paddingRight = previousPadding;
  };
}

function unlock() {
  holders = Math.max(0, holders - 1);
  if (holders > 0) return;

  release?.();
  release = null;
}

/**
 * Freezes the page behind an overlay for as long as `locked` is true.
 *
 * Reference-counted, so overlapping overlays — the preloader and the command
 * palette, say — cannot restore each other's state early.
 */
export function useScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return;

    lock();
    return unlock;
  }, [locked]);
}
