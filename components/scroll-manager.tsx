"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, ReactNode } from "react";
import { useLenis } from "@/components/lenis-context";

export interface ScrollState {
  scrollY: number;
  scrollProgress: number;
  scrollDirection: "up" | "down" | null;
  isScrolling: boolean;
}

interface ScrollManagerContextValue {
  getState: () => ScrollState;
  subscribe: (callback: (state: ScrollState) => void) => () => void;
}

const ScrollManagerContext = createContext<ScrollManagerContextValue | null>(null);

const INITIAL: ScrollState = {
  scrollY: 0,
  scrollProgress: 0,
  scrollDirection: null,
  isScrolling: false,
};

/**
 * One scroll listener for the whole page, fanned out through subscriptions.
 *
 * The context value is deliberately stable: if the provider held scroll state
 * in React state, every frame of a scroll would re-render the entire tree
 * underneath it — including the hero canvas host.
 */
export function ScrollManagerProvider({ children }: { children: ReactNode }) {
  const stateRef = useRef<ScrollState>(INITIAL);
  const callbacksRef = useRef(new Set<(state: ScrollState) => void>());
  const rafRef = useRef<number | null>(null);
  const idleTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const lenis = useLenis();

  const getState = useCallback(() => stateRef.current, []);

  const subscribe = useCallback((callback: (state: ScrollState) => void) => {
    callbacksRef.current.add(callback);
    callback(stateRef.current);
    return () => {
      callbacksRef.current.delete(callback);
    };
  }, []);

  useEffect(() => {
    const publish = (next: ScrollState) => {
      stateRef.current = next;
      callbacksRef.current.forEach((callback) => callback(next));
    };

    const read = () => {
      rafRef.current = null;

      const scrollY = lenis ? lenis.scroll : window.scrollY;
      const maxScroll = lenis
        ? lenis.limit
        : document.documentElement.scrollHeight - window.innerHeight;

      const previous = stateRef.current.scrollY;
      const scrollProgress = maxScroll > 0 ? Math.min(1, Math.max(0, scrollY / maxScroll)) : 0;

      publish({
        scrollY,
        scrollProgress,
        scrollDirection: scrollY > previous ? "down" : scrollY < previous ? "up" : stateRef.current.scrollDirection,
        isScrolling: true,
      });
    };

    const onScroll = () => {
      if (rafRef.current === null) {
        rafRef.current = requestAnimationFrame(read);
      }

      if (idleTimeoutRef.current) clearTimeout(idleTimeoutRef.current);
      idleTimeoutRef.current = setTimeout(() => {
        publish({ ...stateRef.current, isScrolling: false });
      }, 150);
    };

    if (lenis) lenis.on("scroll", onScroll);
    else window.addEventListener("scroll", onScroll, { passive: true });

    window.addEventListener("resize", onScroll, { passive: true });
    read();

    return () => {
      if (lenis) lenis.off("scroll", onScroll);
      else window.removeEventListener("scroll", onScroll);

      window.removeEventListener("resize", onScroll);

      if (idleTimeoutRef.current) clearTimeout(idleTimeoutRef.current);
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [lenis]);

  const value = useMemo(() => ({ getState, subscribe }), [getState, subscribe]);

  return <ScrollManagerContext.Provider value={value}>{children}</ScrollManagerContext.Provider>;
}

export function useScroll() {
  const context = useContext(ScrollManagerContext);
  if (!context) {
    throw new Error("useScroll must be used within a ScrollManagerProvider");
  }
  return context;
}

/** Subscribe to one slice of scroll state, re-rendering only this component. */
function useScrollSlice<T>(select: (state: ScrollState) => T): T {
  const { getState, subscribe } = useScroll();
  const [value, setValue] = useState<T>(() => select(getState()));

  useEffect(() => {
    return subscribe((state) => {
      const next = select(state);
      setValue((previous) => (Object.is(previous, next) ? previous : next));
    });
    // `select` is expected to be a stable module-level function.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subscribe]);

  return value;
}

const selectProgress = (state: ScrollState) => state.scrollProgress;
const selectY = (state: ScrollState) => state.scrollY;
const selectDirection = (state: ScrollState) => state.scrollDirection;

export function useScrollProgress() {
  return useScrollSlice(selectProgress);
}

export function useScrollY() {
  return useScrollSlice(selectY);
}

export function useScrollDirection() {
  return useScrollSlice(selectDirection);
}
