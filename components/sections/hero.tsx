"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { profile } from "@/lib/profile";
import { FRAME_COUNT, framePath } from "@/lib/hero-frames";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const readoutRef = useRef<HTMLOutputElement>(null);

  useEffect(() => {
    const section = sectionRef.current!;
    const stage = stageRef.current!;
    const canvas = canvasRef.current!;
    const context = canvas.getContext("2d");
    if (!context) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const frames = new Map<number, HTMLImageElement>();
    const pending = new Set<number>();
    let active = true;
    let raf = 0;
    let top = 0;
    let distance = 1;
    let target = 0;
    let drawn = -1;
    let direction = 1;

    // Prioritize the visible frame after fast scrolling. Prefetch only its neighbors.
    function render() {
      raf = 0;
      if (!active || motion.matches) return;
      const fraction = Math.max(0, Math.min(1, (window.scrollY - top) / distance));
      const next = Math.round(fraction * (FRAME_COUNT - 1));
      if (next !== target) direction = Math.sign(next - target);
      target = next;
      for (let offset = 0; offset < 6 && pending.size < 4; offset++) {
        const index = target + offset * direction;
        if (index < 0 || index >= FRAME_COUNT || frames.has(index)) continue;
        const image = new Image();
        image.decoding = "async";
        frames.set(index, image);
        pending.add(index);
        image.onload = image.onerror = () => {
          pending.delete(index);
          schedule();
        };
        image.src = framePath(index);
      }

      // Bound decoded-image memory during a full pass through the sequence.
      for (const index of frames.keys()) {
        if (Math.abs(index - target) > 12 && !pending.has(index)) frames.delete(index);
      }
      const frame = frames.get(target);
      if (!frame?.complete || !frame.naturalWidth || drawn === target) return;
      const scale = Math.max(canvas.width / frame.naturalWidth, canvas.height / frame.naturalHeight);
      const width = frame.naturalWidth * scale;
      const height = frame.naturalHeight * scale;
      context!.drawImage(frame, (canvas.width - width) / 2, (canvas.height - height) / 2, width, height);
      drawn = target;
      if (readoutRef.current) readoutRef.current.value = String(target + 1).padStart(3, "0");
    }

    function schedule() {
      if (active && !motion.matches && !raf) raf = requestAnimationFrame(render);
    }

    function measure() {
      top = section.getBoundingClientRect().top + window.scrollY;
      distance = section.offsetHeight - stage.offsetHeight || stage.offsetHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * dpr));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * dpr));
      drawn = -1;
      schedule();
    }

    const observer = new ResizeObserver(measure);
    observer.observe(canvas);
    observer.observe(stage);
    window.addEventListener("scroll", schedule, { passive: true });
    motion.addEventListener("change", measure);
    measure();
    return () => {
      active = false;
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      motion.removeEventListener("change", measure);
      for (const image of frames.values()) image.onload = image.onerror = null;
    };
  }, []);

  return (
    <section ref={sectionRef} id="hero" className="hero-scroll-wrapper" aria-labelledby="hero-title">
      <div ref={stageRef} className="hero-stage">
        <div className="shell hero-layout">
          <div className="hero-copy">
            <p className="flex items-center gap-2 text-sm text-muted">
              <MapPin size={15} aria-hidden />
              Lucknow, India
            </p>
            <h1 id="hero-title" className="display hero-title">
              Harshit <em className="display-italic ml-[0.06em] text-accent md:ml-0">Mishra</em>
            </h1>
            <p className="max-w-[34ch] text-base leading-relaxed text-fg-soft sm:text-lg">
              I build full-stack web apps with React, Node.js and MongoDB.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link href="/projects" className="btn-primary">
                Selected work <ArrowRight aria-hidden size={16} />
              </Link>
              <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                Résumé <ArrowUpRight aria-hidden size={16} />
              </a>
            </div>
          </div>
          <figure className="min-w-0">
            <div
              className="hero-art"
              role="img"
              aria-label="An illustrated developer’s desk with a lamp and a sleeping cat"
            >
              <canvas ref={canvasRef} aria-hidden />
            </div>
            <figcaption className="mt-3 flex items-center justify-between gap-3 text-xs text-muted">
              <span className="hero-instruction">Scroll to explore the studio</span>
              <span className="hidden motion-reduce:inline">The studio</span>
              <span aria-hidden className="font-mono tabular-nums motion-reduce:hidden">
                <output aria-live="off" ref={readoutRef}>
                  001
                </output>{" "}
                / {FRAME_COUNT}
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
