"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence } from "framer-motion";

// Register ScrollTrigger plugin
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const FRAME_COUNT = 270;
const currentFrame = (index: number) =>
  `/hero_Images/ezgif-frame-${String(index).padStart(3, "0")}.jpg`;

export function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  
  useEffect(() => {
    const canvas = canvasRef.current!;
    if (!canvas) return;
    const context = canvas.getContext("2d")!;
    if (!context) return;

    const images: HTMLImageElement[] = [];
    const frameState = { frame: 0 };
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    let destroyed = false;
    let timeline: gsap.core.Timeline | undefined;

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
      render();
    };

    function render() {
      const img = images[frameState.frame];
      if (destroyed || !img?.complete || !img.naturalWidth) return;

      const canvasRatio = canvas.width / canvas.height;
      const imgRatio = img.naturalWidth / img.naturalHeight;
      
      let drawWidth = canvas.width;
      let drawHeight = canvas.height;
      let offsetX = 0;
      let offsetY = 0;

      if (canvasRatio > imgRatio) {
        drawHeight = canvas.width / imgRatio;
        offsetY = (canvas.height - drawHeight) / 2;
      } else {
        drawWidth = canvas.height * imgRatio;
        offsetX = (canvas.width - drawWidth) / 2;
      }

      context.clearRect(0, 0, canvas.width, canvas.height);
      context.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    }

    const loadFrame = (index: number) => new Promise<void>((resolve) => {
      const img = new Image();
      img.decoding = "async";
      img.onload = () => resolve();
      img.onerror = () => resolve();
      img.src = currentFrame(index);
      images[index - 1] = img;
    });

    const loadAnimation = async () => {
      for (let start = 1; start <= FRAME_COUNT; start += 12) {
        await Promise.all(Array.from({ length: Math.min(12, FRAME_COUNT - start + 1) }, (_, offset) => loadFrame(start + offset)));
        if (destroyed) return;
        setLoadingProgress(Math.round((Math.min(start + 11, FRAME_COUNT) / FRAME_COUNT) * 100));
        if (start === 1) render();
      }

      if (destroyed) return;
      resizeCanvas();
      setIsLoaded(true);

      timeline = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=420%",
          pin: true,
          scrub: 0.65,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      timeline.to(frameState, {
        frame: FRAME_COUNT - 1,
        snap: "frame",
        ease: "none",
        onUpdate: () => {
          render();
          const progress = frameState.frame / (FRAME_COUNT - 1);
          document.documentElement.style.setProperty("--hero-progress", String(progress));
          document.documentElement.setAttribute("data-scroll-theme", progress > 0.52 || !prefersDark ? "light" : "dark");
        },
      });
      ScrollTrigger.refresh();
    };

    resizeCanvas();
    loadAnimation();
    window.addEventListener("resize", resizeCanvas);

    return () => {
      destroyed = true;
      timeline?.kill();
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  // Block scrolling while loading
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

  return (
    <>
      <AnimatePresence>
        {!isLoaded && (
          <motion.div 
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background"
          >
            <div className="flex flex-col items-center gap-6 w-full max-w-xs px-4">
              <p className="text-sm font-medium tracking-[0.2em] text-accent uppercase">
                Preparing Experience {loadingProgress}%
              </p>
              <div className="h-0.5 w-full bg-muted/20 overflow-hidden rounded-full">
                <motion.div 
                  className="h-full bg-accent"
                  initial={{ width: 0 }}
                  animate={{ width: `${loadingProgress}%` }}
                  transition={{ ease: "linear", duration: 0.1 }}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div ref={containerRef} className="hero-canvas-container">
        <canvas
          ref={canvasRef}
          className="hero-canvas"
        />
        <div aria-hidden className="hero-canvas-vignette" />
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-10">
          <h1 className="hero-title text-4xl md:text-6xl font-semibold tracking-wide text-center px-4">
            Welcome to my workspace
          </h1>
          <p className="hero-scroll-hint mt-4 font-mono text-sm tracking-widest">
            SCROLL TO EXPLORE
          </p>
        </div>
      </div>
    </>
  );
}
