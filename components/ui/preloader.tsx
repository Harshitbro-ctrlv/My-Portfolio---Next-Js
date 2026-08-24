"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  FRAME_COUNT,
  FRAME_PROGRESS_EVENT,
  getFrameProgress,
  type HeroFrameProgress,
} from "@/lib/hero-frames";
import { profile } from "@/lib/profile";
import { useScrollLock } from "@/hooks/use-scroll-lock";

/** Frames that must be decoded before scrubbing feels solid. */
const READY_TARGET = 18;
/** Never hold the page hostage if the network stalls. */
const HARD_TIMEOUT = 5000;

/**
 * Module-level, on purpose. The home route re-mounts on every client-side
 * navigation back to `/`, and the curtain is a first-load event — not something
 * to replay each time someone returns from another page.
 */
let curtainLifted = false;

export function Preloader() {
  const [progress, setProgress] = useState<HeroFrameProgress>(() => getFrameProgress());
  const [done, setDone] = useState(curtainLifted);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (done) return;

    const onFrames = (event: Event) => {
      setProgress((event as CustomEvent<HeroFrameProgress>).detail);
    };

    window.addEventListener(FRAME_PROGRESS_EVENT, onFrames);
    setProgress(getFrameProgress());

    const hardStop = setTimeout(() => setDone(true), HARD_TIMEOUT);

    return () => {
      window.removeEventListener(FRAME_PROGRESS_EVENT, onFrames);
      clearTimeout(hardStop);
    };
  }, [done]);

  const ready = progress.firstFrameReady && progress.loaded >= READY_TARGET;

  useEffect(() => {
    if (!ready || done) return;
    // Hold the finished state briefly so the counter is readable.
    const timer = setTimeout(() => setDone(true), reduced ? 0 : 320);
    return () => clearTimeout(timer);
  }, [ready, reduced, done]);

  useEffect(() => {
    if (done) curtainLifted = true;
  }, [done]);

  // Hold the page still until the curtain lifts.
  useScrollLock(!done);

  const percent = Math.min(100, Math.round((progress.loaded / READY_TARGET) * 100));

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-preloader flex flex-col justify-between bg-[#0A0A0B] px-5 py-6 text-[#f5f3ee] sm:px-8 sm:py-8"
          initial={false}
          exit={reduced ? { opacity: 0 } : { y: "-100%" }}
          transition={{ duration: reduced ? 0.2 : 0.8, ease: [0.76, 0, 0.24, 1] }}
          aria-live="polite"
          aria-label="Loading"
        >
          <div className="flex items-start justify-between">
            <p className="meta text-[#f5f3ee]/60">{profile.name}</p>
            <p className="meta text-[#f5f3ee]/40">Lucknow, IN</p>
          </div>

          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="meta text-[#f5f3ee]/45">Buffering frame sequence</p>
              <p className="num mt-2 text-[clamp(3.5rem,14vw,9rem)] leading-[0.85] text-[#f5f3ee]">
                {String(percent).padStart(3, "0")}
                <span className="text-[0.28em] align-super text-[#f5f3ee]/40">%</span>
              </p>
            </div>
            <p className="meta-sm shrink-0 pb-3 text-right text-[#f5f3ee]/45">
              {String(Math.min(progress.loaded, FRAME_COUNT)).padStart(3, "0")} / {FRAME_COUNT}
              <br />
              frames decoded
            </p>
          </div>

          <div className="mt-6">
            <div className="h-px w-full bg-[#f5f3ee]/15">
              <div
                className="h-px origin-left bg-[#FF6A3D] transition-transform duration-300 ease-out"
                style={{ transform: `scaleX(${percent / 100})` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
