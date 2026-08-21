"use client";

import { createContext, useContext, useEffect, useRef, useState, ReactNode } from "react";
import { useLenis } from "@/components/lenis-context";

interface ScrollState {
  scrollY: number;
  scrollProgress: number;
  scrollDirection: "up" | "down" | null;
  isScrolling: boolean;
}

interface ScrollManagerContextValue extends ScrollState {
  subscribe: (callback: (state: ScrollState) => void) => () => void;
}

const ScrollManagerContext = createContext<ScrollManagerContextValue | null>(null);

export function ScrollManagerProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ScrollState>({
    scrollY: 0,
    scrollProgress: 0,
    scrollDirection: null,
    isScrolling: false,
  });

  const callbacksRef = useRef<Set<(state: ScrollState) => void>>(new Set());
  const lastScrollYRef = useRef(0);
  const scrollTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const rafRef = useRef<number | null>(null);
  const isInitializedRef = useRef(false);
  const pendingStateRef = useRef<ScrollState | null>(null);
  const scheduledRef = useRef(false);
  const stateRef = useRef(state);
  const scheduleStateUpdateRef = useRef<(newState: ScrollState) => void>(() => {});

  // Keep refs in sync
  stateRef.current = state;

  const lenis = useLenis();

  const notifyCallbacks = (newState: ScrollState) => {
    callbacksRef.current.forEach((callback) => callback(newState));
  };

  const subscribe = (callback: (state: ScrollState) => void) => {
    callbacksRef.current.add(callback);
    callback(state);
    return () => {
      callbacksRef.current.delete(callback);
    };
  };

  const flushPendingState = () => {
    if (pendingStateRef.current) {
      const newState = pendingStateRef.current;
      pendingStateRef.current = null;
      scheduledRef.current = false;
      setState(newState);
      notifyCallbacks(newState);
    }
  };

  const scheduleStateUpdate = (newState: ScrollState) => {
    pendingStateRef.current = newState;
    if (!scheduledRef.current) {
      scheduledRef.current = true;
      rafRef.current = requestAnimationFrame(flushPendingState);
    }
  };

  // Update ref after function is defined
  scheduleStateUpdateRef.current = scheduleStateUpdate;

  useEffect(() => {
    if (isInitializedRef.current) return;
    isInitializedRef.current = true;

    const updateScrollState = () => {
      let scrollY = 0;
      let maxScroll = 0;

      if (lenis?.lenis) {
        scrollY = lenis.lenis.scroll;
        maxScroll = lenis.lenis.limit;
      } else {
        scrollY = window.scrollY;
        maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      }

      const scrollProgress = maxScroll > 0 ? Math.min(1, Math.max(0, scrollY / maxScroll)) : 0;
      const scrollDirection = scrollY > lastScrollYRef.current ? "down" : scrollY < lastScrollYRef.current ? "up" : null;

      lastScrollYRef.current = scrollY;

      const newState: ScrollState = {
        scrollY,
        scrollProgress,
        scrollDirection,
        isScrolling: true,
      };

      scheduleStateUpdateRef.current(newState);

      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
      scrollTimeoutRef.current = setTimeout(() => {
        const endState: ScrollState = {
          ...stateRef.current,
          isScrolling: false,
        };
        scheduleStateUpdateRef.current(endState);
      }, 150);
    };

    if (lenis?.lenis) {
      lenis.lenis.on("scroll", updateScrollState);
    } else {
      window.addEventListener("scroll", updateScrollState, { passive: true });
    }

    updateScrollState();

    return () => {
      if (lenis?.lenis) {
        lenis.lenis.off("scroll", updateScrollState);
      } else {
        window.removeEventListener("scroll", updateScrollState);
      }
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [lenis]);

  return (
    <ScrollManagerContext.Provider value={{ ...state, subscribe }}>
      {children}
    </ScrollManagerContext.Provider>
  );
}

export function useScroll() {
  const context = useContext(ScrollManagerContext);
  if (!context) {
    throw new Error("useScroll must be used within a ScrollManagerProvider");
  }
  return context;
}

export function useScrollProgress() {
  const { scrollProgress, subscribe } = useScroll();
  const [progress, setProgress] = useState(scrollProgress);

  useEffect(() => {
    return subscribe((state) => setProgress(state.scrollProgress));
  }, [subscribe]);

  return progress;
}

export function useScrollY() {
  const { scrollY, subscribe } = useScroll();
  const [y, setY] = useState(scrollY);

  useEffect(() => {
    return subscribe((state) => setY(state.scrollY));
  }, [subscribe]);

  return y;
}

export function useScrollDirection() {
  const { scrollDirection, subscribe } = useScroll();
  const [direction, setDirection] = useState<"up" | "down" | null>(scrollDirection);

  useEffect(() => {
    return subscribe((state) => setDirection(state.scrollDirection));
  }, [subscribe]);

  return direction;
}