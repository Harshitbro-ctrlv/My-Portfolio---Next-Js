"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowTopRightOnSquareIcon, ChevronDownIcon } from "@heroicons/react/24/outline";

const FRAME_COUNT = 270;
const FRAME_LOAD_CONCURRENCY_DESKTOP = 6;
const FRAME_LOAD_CONCURRENCY_MOBILE = 4;
const MAX_DEVICE_PIXEL_RATIO = 2;
const MAX_DEVICE_PIXEL_RATIO_MOBILE = 1.5;
const PREFETCH_RADIUS = 3;
const SMOOTHING_FACTOR_DESKTOP = 0.35;
const SMOOTHING_FACTOR_MOBILE = 0.22;

function framePath(index: number) {
  const clampedIndex = Math.min(Math.max(index, 0), FRAME_COUNT - 1);
  return `/hero_Images/ezgif-frame-${String(clampedIndex + 1).padStart(3, "0")}.jpg`;
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>(Array(FRAME_COUNT).fill(null));
  const queuedFramesRef = useRef(new Set<number>());
  const frameQueueRef = useRef<number[]>([]);
  const activeLoadsRef = useRef(0);
  const targetFrameRef = useRef(0);
  const renderedFrameRef = useRef(0);
  const currentFrameRef = useRef(0);
  const drawnFrameRef = useRef(-1);
  const lastDrawableImageRef = useRef<HTMLImageElement | null>(null);
  const scrollRafRef = useRef<number | null>(null);
  const smoothRafRef = useRef<number | null>(null);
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
        };

        image.src = framePath(0);
      };

      loadFirstFrame();
      window.addEventListener("resize", resizeCanvas, { passive: true });
      resizeCanvas();

      return () => {
        isUnmountedRef.current = true;
        window.removeEventListener("resize", resizeCanvas);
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
        activeLoadsRef.current -= 1;
        processFrameQueue();
      };

      image.onerror = () => {
        // Keep the failed image reference so a scroll never causes repeated requests.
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
      if (scrollRafRef.current !== null) cancelAnimationFrame(scrollRafRef.current);
      if (smoothRafRef.current !== null) cancelAnimationFrame(smoothRafRef.current);
    };
  }, [prefersReducedMotion]);

  return (
    <section ref={sectionRef} id="hero" className="hero-scroll-wrapper">
      <div className="hero-sticky-container">
        <canvas ref={canvasRef} className="hero-canvas" aria-label="Scroll-controlled hero animation" />
        <div aria-hidden className="hero-canvas-vignette" />

        <div className="hero-overlay absolute inset-0 z-10 flex flex-col items-center justify-between px-4 pb-8 pt-24 sm:px-6 sm:pt-28">
          <div className="flex flex-1 items-center justify-center w-full">
            <div className="hero-title max-w-3xl w-full rounded-2xl border border-white/10 bg-black/40 px-6 py-8 text-center shadow-2xl shadow-black/50 backdrop-blur-md sm:px-10 sm:py-10">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.3em] text-[#B8FF4A]">
                BASED IN LUCKNOW · INDIA
              </p>
              <h1 className="mb-5 text-3xl font-light tracking-tight text-white text-balance sm:text-5xl md:text-6xl">
                Building software that feels deliberate.
              </h1>
              <p className="mx-auto mb-8 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base md:text-lg">
                BCA student at National PG College. Full-stack developer crafting deliberate software with MERN stack and modern AI tools.
              </p>
              <div className="mb-8 flex flex-col justify-center gap-3 sm:flex-row">
                <a href="#projects" className="btn btn-primary bg-[#B8FF4A] px-5 py-2.5 font-semibold text-black hover:bg-[#a6eb3e] sm:px-6 sm:py-3">
                  View selected work
                  <ArrowTopRightOnSquareIcon className="h-4 w-4" />
                </a>
                <a href="#contact" className="btn btn-secondary border-white/20 bg-white/10 px-5 py-2.5 text-white backdrop-blur-sm hover:border-white/30 hover:bg-white/20 sm:px-6 sm:py-3">
                  Contact me
                </a>
              </div>
              <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 border-t border-white/10 pt-5 font-mono text-xs text-white/60 sm:text-sm">
                <span>BCA / National PG College</span>
                <span>•</span>
                <span>Full-stack development</span>
                <span>•</span>
                <span>AI & modern web</span>
              </div>
            </div>
          </div>

          <div className="hero-scroll-hint flex flex-col items-center gap-1.5 font-mono text-xs tracking-widest text-white/70">
            <span>SCROLL TO EXPLORE</span>
            <ChevronDownIcon className="h-4 w-4 animate-bounce" />
          </div>
        </div>

        {!isFirstFrameReady && <div aria-hidden className="absolute inset-0 z-20 bg-[#090909]" />}
      </div>
    </section>
  );
}
