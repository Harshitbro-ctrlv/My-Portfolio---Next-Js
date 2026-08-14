"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowTopRightOnSquareIcon, ChevronDownIcon } from "@heroicons/react/24/outline";
import { useDeviceCapabilities } from "@/hooks/use-device-capabilities";

const TOTAL_FRAMES = 270;
const CONCURRENCY_LIMIT = 16;
const LOAD_TIMEOUT = 12000;

const getFramePath = (index: number) =>
  `/hero_Images/ezgif-frame-${String(Math.min(Math.max(1, index), TOTAL_FRAMES)).padStart(3, "0")}.jpg`;

export function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [loadedFrameCount, setLoadedFrameCount] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const isLoadedRef = useRef(false);
  const imagesRef = useRef<(HTMLImageElement | null)[]>(new Array(TOTAL_FRAMES).fill(null));
  const currentFrameIndexRef = useRef(0);
  const lastDrawnImgRef = useRef<HTMLImageElement | null>(null);
  const rafIdRef = useRef<number | null>(null);

  const { isLowEnd, prefersReducedMotion } = useDeviceCapabilities();

  useEffect(() => {
    isLoadedRef.current = isLoaded;
  }, [isLoaded]);

  // Canvas drawing function with fallback to closest loaded frame
  const drawFrame = useCallback((frameIdx: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const images = imagesRef.current;
    let img: HTMLImageElement | null = null;

    if (images[frameIdx]?.complete && images[frameIdx]?.naturalWidth) {
      img = images[frameIdx];
    } else {
      // Find closest loaded frame
      for (let offset = 1; offset < 35; offset++) {
        const prev = frameIdx - offset;
        if (prev >= 0 && images[prev]?.complete && images[prev]?.naturalWidth) {
          img = images[prev];
          break;
        }
        const next = frameIdx + offset;
        if (next < TOTAL_FRAMES && images[next]?.complete && images[next]?.naturalWidth) {
          img = images[next];
          break;
        }
      }
      if (!img) {
        img = lastDrawnImgRef.current;
      }
    }

    if (!img || !img.complete || !img.naturalWidth) return;

    lastDrawnImgRef.current = img;

    const canvasWidth = canvas.width;
    const canvasHeight = canvas.height;
    const canvasRatio = canvasWidth / canvasHeight;
    const imgRatio = img.naturalWidth / img.naturalHeight;

    let drawWidth = canvasWidth;
    let drawHeight = canvasHeight;
    let offsetX = 0;
    let offsetY = 0;

    if (canvasRatio > imgRatio) {
      drawHeight = canvasWidth / imgRatio;
      offsetY = (canvasHeight - drawHeight) / 2;
    } else {
      drawWidth = canvasHeight * imgRatio;
      offsetX = (canvasWidth - drawWidth) / 2;
    }

    ctx.clearRect(0, 0, canvasWidth, canvasHeight);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  }, []);

  // Resize canvas according to device pixel ratio
  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, isLowEnd ? 1.25 : 2);
    canvas.width = Math.round(window.innerWidth * dpr);
    canvas.height = Math.round(window.innerHeight * dpr);
    drawFrame(currentFrameIndexRef.current);
  }, [drawFrame, isLowEnd]);

  useEffect(() => {
    if (prefersReducedMotion) {
      setIsLoaded(true);
      return;
    }

    let destroyed = false;
    let loadedCount = 0;
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

    // Preload single frame helper
    const preloadImage = (index: number): Promise<HTMLImageElement> => {
      return new Promise((resolve) => {
        const img = new Image();
        img.decoding = "async";

        const onFinish = () => {
          img.onload = null;
          img.onerror = null;
          if (!destroyed) {
            loadedCount++;
            setLoadedFrameCount(loadedCount);
            setLoadingProgress(Math.round((loadedCount / TOTAL_FRAMES) * 100));
          }
          resolve(img);
        };

        img.onload = onFinish;
        img.onerror = onFinish;
        img.src = getFramePath(index);
        imagesRef.current[index - 1] = img;
      });
    };

    // Concurrent pool preloader
    const preloadAllFrames = async () => {
      // Step 1: Preload frame 1 first so we can paint immediately
      await preloadImage(1);
      if (destroyed) return;
      resizeCanvas();
      drawFrame(0);

      // Step 2: Concurrently load all frames in parallel pool
      const queue: number[] = [];
      for (let i = 2; i <= TOTAL_FRAMES; i++) {
        queue.push(i);
      }

      const concurrency = isLowEnd ? 8 : CONCURRENCY_LIMIT;
      const workers = Array.from({ length: concurrency }, async () => {
        while (queue.length > 0 && !destroyed) {
          const nextIndex = queue.shift();
          if (nextIndex !== undefined) {
            await preloadImage(nextIndex);
          }
        }
      });

      // Timeout fallback to ensure UI is never stuck
      const timeoutPromise = new Promise((resolve) => setTimeout(resolve, LOAD_TIMEOUT));

      await Promise.race([Promise.all(workers), timeoutPromise]);

      if (!destroyed) {
        setLoadingProgress(100);
        setTimeout(() => {
          if (!destroyed) {
            setIsLoaded(true);
            drawFrame(currentFrameIndexRef.current);
          }
        }, 200);
      }
    };

    preloadAllFrames();

    // Scroll listener with RAF throttling
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const totalScrollDistance = containerRef.current.offsetHeight - window.innerHeight;
      if (totalScrollDistance <= 0) return;

      const currentScroll = -rect.top;
      const progress = Math.max(0, Math.min(1, currentScroll / totalScrollDistance));

      setScrollProgress(progress);

      const targetFrame = Math.min(
        TOTAL_FRAMES - 1,
        Math.max(0, Math.floor(progress * (TOTAL_FRAMES - 1)))
      );

      currentFrameIndexRef.current = targetFrame;

      if (rafIdRef.current === null) {
        rafIdRef.current = requestAnimationFrame(() => {
          drawFrame(currentFrameIndexRef.current);
          document.documentElement.style.setProperty("--hero-progress", String(progress));
          document.documentElement.setAttribute(
            "data-scroll-theme",
            progress > 0.52 || !prefersDark ? "light" : "dark"
          );
          rafIdRef.current = null;
        });
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();

    return () => {
      destroyed = true;
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
      }
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, [drawFrame, isLowEnd, prefersReducedMotion, resizeCanvas]);

  // Lock scroll while loading
  useEffect(() => {
    if (!isLoaded) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isLoaded]);

  // Calculate dynamic opacity and transform for hero content based on scroll
  // Hero text fully disappears by scrollProgress = 0.15 so the 270 frames play unobscured
  const textOpacity = Math.max(0, Math.min(1, 1 - scrollProgress / 0.14));
  const textTranslateY = -(scrollProgress / 0.14) * 36;
  const isTextHidden = scrollProgress > 0.15;

  if (prefersReducedMotion) {
    return (
      <div className="relative w-full py-24 sm:py-32 min-h-[85vh] flex items-center justify-center bg-background">
        <div className="section-shell max-w-3xl text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-accent mb-4">
            BASED IN LUCKNOW · INDIA
          </p>
          <h1 className="text-display-lg font-light tracking-tight text-foreground mb-6 text-balance">
            Building software that feels deliberate.
          </h1>
          <p className="text-body-lg text-muted mb-10 max-w-xl mx-auto">
            BCA student at National PG College. Full-stack developer crafting deliberate software with MERN stack and modern AI tools.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center mb-16">
            <a href="#projects" className="btn btn-primary px-5 py-2.5 sm:px-6 sm:py-3">
              View selected work
              <ArrowTopRightOnSquareIcon className="h-4 w-4" />
            </a>
            <a href="#contact" className="btn btn-secondary px-5 py-2.5 sm:px-6 sm:py-3">
              Contact me
            </a>
          </div>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-muted text-sm font-mono border-t border-subtle pt-8">
            <span>BCA / National PG College</span>
            <span>Full-stack development</span>
            <span>AI / modern web technologies</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <section id="hero" className="relative p-0 border-none m-0">
      {/* Modern Loading Screen Overlay */}
      <AnimatePresence>
        {!isLoaded && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.99 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#090909] text-white"
          >
            <div className="relative flex flex-col items-center gap-8 w-full max-w-sm px-6 text-center">
              {/* Glowing Monogram */}
              <div className="relative flex items-center justify-center">
                <div className="absolute -inset-2 bg-gradient-to-r from-[#B8FF4A]/30 to-[#B8FF4A]/10 rounded-2xl blur-xl animate-pulse" />
                <div className="relative grid h-16 w-16 place-items-center rounded-2xl bg-black/60 border border-white/10 backdrop-blur-xl shadow-2xl shadow-[#B8FF4A]/20">
                  <span className="font-mono text-xl font-bold tracking-tight text-[#B8FF4A]">
                    HM
                  </span>
                </div>
              </div>

              {/* Title & Progress Info */}
              <div className="space-y-2">
                <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#B8FF4A]">
                  INITIALIZING EXPERIENCE
                </p>
                <div className="font-mono text-4xl font-light tracking-tight text-white">
                  {loadingProgress}%
                </div>
                <p className="font-mono text-[11px] text-white/50 tracking-wider">
                  Loaded {loadedFrameCount} / {TOTAL_FRAMES} frames
                </p>
              </div>

              {/* Modern Shimmer Progress Bar */}
              <div className="relative h-1.5 w-full bg-white/10 overflow-hidden rounded-full p-[1px]">
                <motion.div
                  className="h-full bg-gradient-to-r from-[#B8FF4A] to-[#86efac] rounded-full shadow-[0_0_12px_rgba(184,255,74,0.6)]"
                  initial={{ width: 0 }}
                  animate={{ width: `${loadingProgress}%` }}
                  transition={{ ease: "easeOut", duration: 0.2 }}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Canvas Scroll Wrapper */}
      <div ref={containerRef} className="hero-scroll-wrapper">
        <div className="hero-sticky-container">
          <canvas
            ref={canvasRef}
            className="hero-canvas"
            style={{ willChange: "transform" }}
          />
          <div aria-hidden className="hero-canvas-vignette" />

          {/* Hero Content Overlay with Clearance for Fixed Navbar */}
          <div
            className={`absolute inset-0 flex flex-col items-center justify-between z-10 px-4 sm:px-6 pt-24 sm:pt-28 pb-8 transition-all duration-300 ${
              isTextHidden ? "pointer-events-none" : ""
            }`}
            style={{
              opacity: textOpacity,
              transform: `translateY(${textTranslateY}px)`,
              visibility: isTextHidden ? "hidden" : "visible",
            }}
          >
            <div className="flex-1 flex items-center justify-center w-full">
              <div className="max-w-3xl w-full text-center pointer-events-auto hero-title bg-black/40 backdrop-blur-md px-6 py-8 sm:px-10 sm:py-10 rounded-2xl border border-white/10 shadow-2xl shadow-black/50">
                <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-[#B8FF4A] mb-3">
                  BASED IN LUCKNOW · INDIA
                </p>
                <h1 className="text-3xl sm:text-5xl md:text-6xl font-light tracking-tight text-white mb-5 text-balance">
                  Building software that feels deliberate.
                </h1>
                <p className="text-sm sm:text-base md:text-lg text-white/80 mb-8 max-w-xl mx-auto leading-relaxed">
                  BCA student at National PG College. Full-stack developer crafting deliberate software with MERN stack and modern AI tools.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center mb-8">
                  <a
                    href="#projects"
                    className="btn btn-primary px-5 py-2.5 sm:px-6 sm:py-3 bg-[#B8FF4A] text-black hover:bg-[#a6eb3e] font-semibold"
                  >
                    View selected work
                    <ArrowTopRightOnSquareIcon className="h-4 w-4" />
                  </a>
                  <a
                    href="#contact"
                    className="btn btn-secondary px-5 py-2.5 sm:px-6 sm:py-3 bg-white/10 border-white/20 text-white hover:bg-white/20 hover:border-white/30 backdrop-blur-sm"
                  >
                    Contact me
                  </a>
                </div>
                <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-white/60 text-xs sm:text-sm font-mono border-t border-white/10 pt-5">
                  <span>BCA / National PG College</span>
                  <span>•</span>
                  <span>Full-stack development</span>
                  <span>•</span>
                  <span>AI &amp; modern web</span>
                </div>
              </div>
            </div>

            {/* Scroll Indicator */}
            <div
              className="flex flex-col items-center gap-1.5 font-mono text-xs tracking-widest text-white/70 transition-opacity duration-300"
              style={{
                opacity: Math.max(0, 1 - scrollProgress * 15),
              }}
            >
              <span>SCROLL TO EXPLORE</span>
              <ChevronDownIcon className="h-4 w-4 animate-bounce" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}