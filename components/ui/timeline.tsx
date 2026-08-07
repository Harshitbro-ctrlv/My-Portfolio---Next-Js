"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { BuildingOfficeIcon, CalendarDaysIcon } from "@heroicons/react/24/outline";
import type { TimelineItem } from "@/types/profile";
import { Reveal } from "@/components/ui/motion";

export function Timeline({ items }: { items: TimelineItem[] }) {
  const target = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target, offset: ["start 75%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 });

  return (
    <div ref={target} className="relative mx-auto max-w-4xl mt-16">
      {/* Background Track */}
      <div aria-hidden className="absolute bottom-0 left-4 top-0 w-px bg-muted/15 md:left-1/2" />
      
      {/* Animated Track */}
      <motion.div 
        aria-hidden 
        className="absolute bottom-0 left-4 top-0 w-px bg-accent md:left-1/2 origin-top" 
        style={{ scaleY: reduced ? 1 : scaleY }} 
      />
      
      <div className="space-y-16">
        {items.map((item, index) => (
          <Reveal key={`${item.title}-${item.period}`} delay={index * 0.08} variant={index % 2 === 0 ? "left" : "right"}>
            <article className="relative grid gap-8 pl-12 md:grid-cols-2 md:gap-16 md:pl-0">
              
              {/* Node on the line */}
              <span aria-hidden className="absolute left-[11px] top-3 z-10 h-3 w-3 rounded-full border-2 border-background bg-accent md:left-[calc(50%-6px)]" />
              
              <div className={index % 2 === 0 ? "md:text-right" : "md:col-start-2"}>
                <div className={`flex items-center gap-2 text-accent mb-3 ${index % 2 === 0 ? "md:justify-end" : ""}`}>
                  <CalendarDaysIcon className="h-4 w-4" />
                  <p className="font-mono text-xs uppercase tracking-widest">{item.period}</p>
                </div>
                <h3 className="text-xl font-medium text-foreground mb-2">{item.title}</h3>
                <div className={`flex items-center gap-2 text-muted ${index % 2 === 0 ? "md:justify-end" : ""}`}>
                  <BuildingOfficeIcon className="h-4 w-4 shrink-0" />
                  <p className="text-sm">{item.organization}</p>
                </div>
              </div>
              
              <div className={index % 2 === 0 ? "md:col-start-2 md:row-start-1" : ""}>
                <div className="rounded-2xl p-6 bg-surface/50 border border-muted/10 transition-colors hover:border-accent/30">
                  <p className="leading-relaxed text-muted text-sm">{item.description}</p>
                  {item.tags?.length ? (
                    <div className="mt-6 flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span key={tag} className="px-2.5 py-1 rounded-md bg-muted/10 text-xs font-medium text-foreground">
                          {tag}
                        </span>
                      ))}
                    </div>
                  ) : null}
                </div>
              </div>
              
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
