"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { profile } from "@/lib/profile";
import {
  FRAME_COUNT,
  framePath,
  getFrameProgress,
  publishFrameProgress,
} from "@/lib/hero-frames";

const FRAME_LOAD_CONCURRENCY_DESKTOP = 6;
const FRAME_LOAD_CONCURRENCY_MOBILE = 4;
const MAX_DEVICE_PIXEL_RATIO = 2;
const MAX_DEVICE_PIXEL_RATIO_MOBILE = 1.5;
const PREFETCH_RADIUS = 3;
const SMOOTHING_FACTOR_DESKTOP = 0.35;
const SMOOTHING_FACTOR_MOBILE = 0.22;

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameReadoutRef = useRef<HTMLSpanElement>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>(Array(FRAME_COUNT).fill(null));
  const queuedFramesRef = useRef(new Set<number>());
  const frameQueueRef = useRef<number[]>([]);
  const activeLoadsRef = useRef(0);
  const loadedFramesRef = useRef(0);
  const targetFrameRef = useRef(0);
  const renderedFrameRef = useRef(0);
  const currentFrameRef = useRef(0);
  const drawnFrameRef = useRef(-1);
  const lastDrawableImageRef = useRef<HTMLImageElement | null>(null);
  const scrollRafRef = useRef<number | null>(null);
  const smoothRafRef = useRef<number | null>(null);
  const notifyRafRef = useRef<number | null>(null);
  const isUnmountedRef = useRef(false);
  const [isFirstFrameReady, setIsFirstFrameReady] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    // Check for reduced motion preference
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;

    const context = canvas.getContext("2d", { alpha: false });
    if (!context) return;

    isUnmountedRef.current = false;

    // Detect mobile / low-power devices once — they get a lighter render path.
    const isMobile = window.matchMedia("(max-width: 768px)").matches;
    const dprCap = isMobile ? MAX_DEVICE_PIXEL_RATIO_MOBILE : MAX_DEVICE_PIXEL_RATIO;
    const loadConcurrency = isMobile
      ? FRAME_LOAD_CONCURRENCY_MOBILE
      : FRAME_LOAD_CONCURRENCY_DESKTOP;
    const smoothing = isMobile ? SMOOTHING_FACTOR_MOBILE : SMOOTHING_FACTOR_DESKTOP;

    // Cached layout measurements — the scroll handler must never touch layout.
    let cachedScrollableDistance = 1;
    let cachedSectionTop = 0;

    const measure = () => {
      const rect = section.getBoundingClientRect();
      cachedSectionTop = rect.top + window.scrollY;
      const stickyViewportHeight = canvas.getBoundingClientRect().height;
      cachedScrollableDistance = Math.max(1, section.offsetHeight - stickyViewportHeight);
    };

    // Buffer progress is reported at most once per animation frame so the
    // preloader can show real numbers without thrashing React.
    const notifyProgress = (firstFrameReady: boolean) => {
      if (notifyRafRef.current !== null) return;

      notifyRafRef.current = requestAnimationFrame(() => {
        notifyRafRef.current = null;
        publishFrameProgress({
          loaded: loadedFramesRef.current,
          total: FRAME_COUNT,
          firstFrameReady: firstFrameReady || getFrameProgress().firstFrameReady,
        });
      });
    };

    // If user prefers reduced motion, only load and show the first frame
    if (prefersReducedMotion) {
      const drawStaticFrame = () => {
        const image = imagesRef.current[0];
        if (!image || !image.complete || image.naturalWidth === 0) return;

        const canvasWidth = canvas.width;
        const canvasHeight = canvas.height;
        const imageRatio = image.naturalWidth / image.naturalHeight;
        const canvasRatio = canvasWidth / canvasHeight;

        let drawWidth = canvasWidth;
        let drawHeight = canvasHeight;
        let offsetX = 0;
        let offsetY = 0;

        if (canvasRatio > imageRatio) {
          drawHeight = canvasWidth / imageRatio;
          offsetY = (canvasHeight - drawHeight) / 2;
        } else {
          drawWidth = canvasHeight * imageRatio;
          offsetX = (canvasWidth - drawWidth) / 2;
        }

        context.clearRect(0, 0, canvasWidth, canvasHeight);
        context.drawImage(image, offsetX, offsetY, drawWidth, drawHeight);
      };

      const resizeCanvas = () => {
        const bounds = canvas.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, dprCap);
        const width = Math.max(1, Math.round(bounds.width * dpr));
        const height = Math.max(1, Math.round(bounds.height * dpr));

        if (canvas.width !== width || canvas.height !== height) {
          canvas.width = width;
          canvas.height = height;
        }

        drawStaticFrame();
      };

      const loadFirstFrame = () => {
        if (imagesRef.current[0]) return;

        const image = new Image();
        image.decoding = "async";
        imagesRef.current[0] = image;

        image.onload = () => {
          if (!isUnmountedRef.current) {
            setIsFirstFrameReady(true);
            resizeCanvas();
          }
          loadedFramesRef.current = FRAME_COUNT;
          notifyProgress(true);
        };

        image.onerror = () => {
          // Never leave the preloader hanging on a failed request.
          loadedFramesRef.current = FRAME_COUNT;
          notifyProgress(true);
        };

        image.src = framePath(0);
      };

      loadFirstFrame();
      window.addEventListener("resize", resizeCanvas, { passive: true });
      resizeCanvas();

      return () => {
        isUnmountedRef.current = true;
        window.removeEventListener("resize", resizeCanvas);
        if (notifyRafRef.current !== null) {
          cancelAnimationFrame(notifyRafRef.current);
          notifyRafRef.current = null;
        }
      };
    }

    const drawFrame = (frameIndex: number, force = false) => {
      const requestedImage = imagesRef.current[frameIndex];
      const image = requestedImage?.complete && requestedImage.naturalWidth > 0
        ? requestedImage
        : lastDrawableImageRef.current;

      if (!image || !image.complete || image.naturalWidth === 0) return;
      if (!force && frameIndex === drawnFrameRef.current && image === lastDrawableImageRef.current) return;

      const canvasWidth = canvas.width;
      const canvasHeight = canvas.height;
      const imageRatio = image.naturalWidth / image.naturalHeight;
      const canvasRatio = canvasWidth / canvasHeight;

      let drawWidth = canvasWidth;
      let drawHeight = canvasHeight;
      let offsetX = 0;
      let offsetY = 0;

      if (canvasRatio > imageRatio) {
        drawHeight = canvasWidth / imageRatio;
        offsetY = (canvasHeight - drawHeight) / 2;
      } else {
        drawWidth = canvasHeight * imageRatio;
        offsetX = (canvasWidth - drawWidth) / 2;
      }

      context.clearRect(0, 0, canvasWidth, canvasHeight);
      context.imageSmoothingEnabled = true;
      context.imageSmoothingQuality = isMobile ? "medium" : "high";
      context.drawImage(image, offsetX, offsetY, drawWidth, drawHeight);

      // Frame readout is written straight to the DOM — a React state update
      // per frame would defeat the point of the cached render loop.
      if (frameReadoutRef.current && frameIndex !== drawnFrameRef.current) {
        frameReadoutRef.current.textContent = String(frameIndex + 1).padStart(3, "0");
      }

      lastDrawableImageRef.current = image;
      drawnFrameRef.current = frameIndex;
    };

    const resizeCanvas = () => {
      const bounds = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, dprCap);
      const width = Math.max(1, Math.round(bounds.width * dpr));
      const height = Math.max(1, Math.round(bounds.height * dpr));

      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }

      measure();
      drawFrame(Math.round(renderedFrameRef.current), true);
    };

    // Smooth interpolation loop: eases the rendered frame toward the scroll
    // target instead of snapping. Self-terminates when it catches up, so no
    // idle CPU burn between scrolls.
    const smoothLoop = () => {
      smoothRafRef.current = null;
      if (isUnmountedRef.current) return;

      const target = targetFrameRef.current;
      const rendered = renderedFrameRef.current;
      const diff = target - rendered;

      if (Math.abs(diff) < 0.02) {
        renderedFrameRef.current = target;
        drawFrame(target);
        return;
      }

      renderedFrameRef.current = rendered + diff * smoothing;
      const frameToDraw = Math.round(renderedFrameRef.current);
      currentFrameRef.current = frameToDraw;
      drawFrame(frameToDraw);

      // Keep the frames we are easing toward hot in the load queue.
      for (let offset = -PREFETCH_RADIUS; offset <= PREFETCH_RADIUS; offset += 1) {
        enqueueFrame(clamp(frameToDraw + offset, 0, FRAME_COUNT - 1));
      }

      smoothRafRef.current = requestAnimationFrame(smoothLoop);
    };

    const ensureSmoothLoop = () => {
      if (smoothRafRef.current === null && !isUnmountedRef.current) {
        smoothRafRef.current = requestAnimationFrame(smoothLoop);
      }
    };

    // Scroll handler: pure math on cached values — zero layout reads.
    const updateFromScroll = () => {
      scrollRafRef.current = null;
      if (isUnmountedRef.current) return;

      const currentScroll = window.scrollY - cachedSectionTop;
      const progress = clamp(currentScroll / cachedScrollableDistance, 0, 1);

      section.style.setProperty("--hero-progress", String(progress));
      targetFrameRef.current = clamp(
        Math.round(progress * (FRAME_COUNT - 1)),
        0,
        FRAME_COUNT - 1
      );

      ensureSmoothLoop();
    };

    const scheduleUpdate = () => {
      if (scrollRafRef.current === null) {
        scrollRafRef.current = requestAnimationFrame(updateFromScroll);
      }
    };

    function loadFrame(index: number) {
      if (imagesRef.current[index]) return;

      const image = new Image();
      image.decoding = "async";
      imagesRef.current[index] = image;

      image.onload = () => {
        if (!isUnmountedRef.current) {
          if (index === 0) setIsFirstFrameReady(true);
          if (index === Math.round(renderedFrameRef.current)) drawFrame(index);
          if (index === targetFrameRef.current) ensureSmoothLoop();
        }
        loadedFramesRef.current += 1;
        notifyProgress(index === 0);
        activeLoadsRef.current -= 1;
        processFrameQueue();
      };

      image.onerror = () => {
        // Keep the failed image reference so a scroll never causes repeated requests.
        loadedFramesRef.current += 1;
        notifyProgress(index === 0);
        activeLoadsRef.current -= 1;
        processFrameQueue();
      };

      image.src = framePath(index);
    }

    function processFrameQueue() {
      while (
        activeLoadsRef.current < loadConcurrency &&
        frameQueueRef.current.length > 0 &&
        !isUnmountedRef.current
      ) {
        const index = frameQueueRef.current.shift();
        if (index === undefined) break;
        queuedFramesRef.current.delete(index);

        if (imagesRef.current[index]) continue;
        activeLoadsRef.current += 1;
        loadFrame(index);
      }
    }

    function enqueueFrame(index: number, prioritize = false) {
      if (index < 0 || index >= FRAME_COUNT) return;
      if (imagesRef.current[index]) return;

      if (queuedFramesRef.current.has(index)) {
        if (prioritize) {
          frameQueueRef.current = frameQueueRef.current.filter((queuedIndex) => queuedIndex !== index);
          frameQueueRef.current.unshift(index);
        }
        return;
      }

      queuedFramesRef.current.add(index);
      if (prioritize) frameQueueRef.current.unshift(index);
      else frameQueueRef.current.push(index);
      processFrameQueue();
    }

    // Frame 001 is intentionally requested before the remaining sequence.
    enqueueFrame(0, true);
    for (let index = 1; index < FRAME_COUNT; index += 1) enqueueFrame(index);

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", resizeCanvas, { passive: true });
    resizeCanvas();
    measure();
    scheduleUpdate();

    // Recompute cached layout once fonts/images settle.
    const measureDelayed = setTimeout(measure, 500);

    return () => {
      isUnmountedRef.current = true;
      clearTimeout(measureDelayed);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", resizeCanvas);
      // Reset the ids as well as cancelling: the `=== null` checks above are
      // the scheduling guards, so a stale id would permanently wedge the
      // engine after a Strict Mode remount.
      if (scrollRafRef.current !== null) {
        cancelAnimationFrame(scrollRafRef.current);
        scrollRafRef.current = null;
      }
      if (smoothRafRef.current !== null) {
        cancelAnimationFrame(smoothRafRef.current);
        smoothRafRef.current = null;
      }
      if (notifyRafRef.current !== null) {
        cancelAnimationFrame(notifyRafRef.current);
        notifyRafRef.current = null;
      }
    };
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="hero-scroll-wrapper"
      data-static={prefersReducedMotion ? "true" : undefined}
      aria-label="Introduction"
    >
      <div className="hero-sticky-container">
        <canvas
          ref={canvasRef}
          className="hero-canvas"
          role="img"
          aria-label="Illustrated desk workspace animating from night to day as you scroll"
        />
        <div aria-hidden className="hero-scrim" />
        <div aria-hidden className="hero-scrim-edge" />

        <div className="absolute inset-0 z-10 flex flex-col justify-end pb-8 pt-24 sm:pb-10 md:pb-12">
          <div className="shell w-full">
            {/* --- Editorial lede --- */}
            <div className="hero-lede max-w-[22ch] sm:max-w-none">
              <p className="meta text-[#f5f3ee]/55">
                Portfolio <span className="mx-2 text-[#f5f3ee]/25">/</span> 2026
              </p>

              <h1 className="display mt-4 text-display-xl text-[#f5f3ee]">
                Harshit
                <br />
                Mishra
              </h1>

              <p className="display-italic mt-3 text-[clamp(1.35rem,3.4vw,2.5rem)] leading-none text-[#f5f3ee]/70">
                full-stack developer
              </p>

              <p className="mt-6 max-w-measure text-body-sm text-[#f5f3ee]/70 sm:text-body-md">
                Building modern web applications with the MERN stack, and exploring
                AI-assisted software development.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link href="/projects" className="btn-on-media" data-cursor-label="View">
                  Selected work
                  <span aria-hidden className="text-[1.1em] leading-none">↓</span>
                </Link>
                <a
                  href={`mailto:${profile.email}`}
                  className="meta text-[#f5f3ee]/70 transition-colors hover:text-[#f5f3ee]"
                >
                  <span className="link-swipe">{profile.email}</span>
                </a>
              </div>
            </div>

            {/* --- Instrument panel --- */}
            <div className="hero-telemetry mt-10 border-t border-[#f5f3ee]/15 pt-4 sm:mt-12">
              <dl className="grid grid-cols-2 gap-x-6 gap-y-4 md:grid-cols-4">
                <div>
                  <dt className="meta-sm text-[#f5f3ee]/40">Status</dt>
                  <dd className="meta mt-1.5 flex items-center gap-2 text-[#f5f3ee]/85">
                    <span
                      aria-hidden
                      className="status-dot h-1.5 w-1.5 rounded-full bg-[#FF6A3D]"
                    />
                    Building
                  </dd>
                </div>

                <div>
                  <dt className="meta-sm text-[#f5f3ee]/40">Location</dt>
                  <dd className="meta mt-1.5 text-[#f5f3ee]/85">Lucknow, IN</dd>
                </div>

                <div className="hidden md:block">
                  <dt className="meta-sm text-[#f5f3ee]/40">Coordinates</dt>
                  <dd className="meta mt-1.5 text-[#f5f3ee]/85">26.85°N 80.95°E</dd>
                </div>

                <div>
                  <dt className="meta-sm text-[#f5f3ee]/40">Frame</dt>
                  <dd className="meta mt-1.5 text-[#f5f3ee]/85">
                    <span ref={frameReadoutRef}>001</span>
                    <span className="text-[#f5f3ee]/35"> / {FRAME_COUNT}</span>
                  </dd>
                  <div aria-hidden className="hero-frame-track mt-2" />
                </div>
              </dl>
            </div>
          </div>
        </div>

        {/* --- Scroll cue --- */}
        {!prefersReducedMotion && (
          <div
            aria-hidden
            className="hero-cue pointer-events-none absolute bottom-6 right-5 z-10 hidden flex-col items-center gap-2 sm:right-8 md:flex lg:right-14"
          >
            <span className="meta-sm [writing-mode:vertical-rl] text-[#f5f3ee]/55">
              Scroll to play sequence
            </span>
            <span className="hero-cue-arrow text-[#f5f3ee]/70">↓</span>
          </div>
        )}

        {!isFirstFrameReady && <div aria-hidden className="absolute inset-0 z-20 bg-[#0A0A0B]" />}
      </div>
    </section>
  );
}
