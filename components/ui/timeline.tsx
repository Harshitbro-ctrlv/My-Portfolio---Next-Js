"use client";

import { useRef, useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import type { TimelineItem } from "@/types/profile";
import { Reveal } from "@/components/ui/motion";
import { useDeviceCapabilities } from "@/hooks/use-device-capabilities";

interface TimelineProps {
  items: TimelineItem[];
  type: "experience" | "education";
}

export function Timeline({ items, type }: TimelineProps) {
  const target = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { isLowEnd } = useDeviceCapabilities();
  const shouldAnimate = !reduced && !isLowEnd;
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!shouldAnimate || !target.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const ratio = entry.intersectionRatio;
        setProgress(Math.max(0, Math.min(1, ratio)));
      },
      { rootMargin: "0px", threshold: [0, 0.25, 0.5, 0.75, 1] }
    );

    observer.observe(target.current);
    return () => observer.disconnect();
  }, [shouldAnimate]);

  return (
    <div ref={target} className="relative mx-auto max-w-3xl">
      {/* Vertical Rule */}
      <div aria-hidden className="absolute left-4 top-0 bottom-0 w-px bg-subtle" />
      
      {/* Animated Progress Rule */}
      <div 
        aria-hidden 
        className="absolute left-4 top-0 w-px bg-accent origin-top transition-transform duration-300 ease-out" 
        style={{ height: "100%", transform: `scaleY(${shouldAnimate ? progress : 1})` }} 
      />
      
      <div className="space-y-10 sm:space-y-12">
        {items.map((item, index) => (
          <Reveal key={`${type}-${item.title}-${item.period}`} delay={index * 0.06}>
            <article className="relative pl-10 sm:pl-14 lg:pl-16">
              {/* Number + Node */}
              <div className="absolute left-0 top-1 sm:top-2 flex items-center gap-2">
                <span className="font-mono text-[10px] sm:text-[11px] text-muted w-7 sm:w-8 text-right">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span aria-hidden className="relative z-10 flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full border-2 border-background bg-accent">
                  <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-background" />
                </span>
              </div>
              
              {/* Content */}
              <div className="pt-1 pb-6 sm:pb-8 border-b border-subtle/50 last:border-0">
                <header className="mb-3 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <h3 className="text-heading-md font-medium text-foreground">
                      {item.title}
                    </h3>
                    <span className="px-2 py-0.5 rounded font-mono text-[10px] uppercase tracking-[0.1em] bg-subtle text-muted">
                      {type === "experience" ? "Experience" : "Education"}
                    </span>
                  </div>
                  <time className="font-mono text-[11px] text-accent whitespace-nowrap" dateTime={item.period}>
                    {item.period}
                  </time>
                </header>
                
                <p className="text-body-md text-muted mb-3">
                  {item.organization}
                </p>
                
                <p className="text-body-sm text-muted leading-relaxed mb-4 max-w-prose">
                  {item.description}
                </p>
                
                {item.tags?.length && (
                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span key={tag} className="px-2.5 py-1 rounded font-mono text-[10px] text-muted bg-subtle border border-subtle">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  );
}