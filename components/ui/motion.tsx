"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { PropsWithChildren, ReactNode } from "react";
import React from "react";
import { cn } from "@/lib/utils";
import { useDeviceCapabilities } from "@/hooks/use-device-capabilities";

type RevealProps = PropsWithChildren<{
  className?: string;
  delay?: number;
  id?: string;
}>;

export function Reveal({ children, className, delay = 0, id }: RevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const { isLowEnd } = useDeviceCapabilities();

  const shouldAnimate = !prefersReducedMotion && !isLowEnd;

  // On low-end devices, use simple CSS-based animation instead of Framer Motion
  // to avoid IntersectionObserver overhead and layout thrashing
  if (!shouldAnimate) {
    return (
      <div
        id={id}
        className={cn(className, "animate-fade-in-up")}
        style={{ animationDelay: `${Math.min(delay, 0.2)}s` }}
      >
        {children}
      </div>
    );
  }

  return (
    <motion.div
      id={id}
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1, margin: "0px 0px -32px" }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: Math.min(delay, 0.2) }}
    >
      {children}
    </motion.div>
  );
}

type StaggerItemProps = {
  children: ReactNode;
  className?: string;
  baseDelay?: number;
  stepDelay?: number;
  index: number;
};

function StaggerItem({ children, className, baseDelay = 0, stepDelay = 0.04, index }: StaggerItemProps) {
  const prefersReducedMotion = useReducedMotion();
  const { isLowEnd } = useDeviceCapabilities();

  const shouldAnimate = !prefersReducedMotion && !isLowEnd;
  const totalDelay = baseDelay + index * stepDelay;

  // On low-end devices, use CSS-based animation to avoid IntersectionObserver overhead
  if (!shouldAnimate) {
    return (
      <div
        className={cn(className, "animate-fade-in-up")}
        style={{ animationDelay: `${Math.min(totalDelay, 0.3)}s` }}
      >
        {children}
      </div>
    );
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1], delay: totalDelay }}
    >
      {children}
    </motion.div>
  );
}

type StaggerProps = {
  children: ReactNode;
  className?: string;
  baseDelay?: number;
  stepDelay?: number;
};

export function Stagger({ children, className, baseDelay = 0, stepDelay = 0.04 }: StaggerProps) {
  return (
    <div className={className}>
      {React.Children.map(children, (child, index) => {
        if (!React.isValidElement(child)) return child;
        return (
          <StaggerItem
            key={child.key ?? index}
            baseDelay={baseDelay}
            stepDelay={stepDelay}
            index={index}
          >
            {child}
          </StaggerItem>
        );
      })}
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
}) {
  return (
    <Reveal className={cn("mb-10 max-w-3xl sm:mb-14", className)}>
      <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-accent">{eyebrow}</p>
      <h2 className="mt-4 text-display-sm font-light tracking-tight text-foreground text-balance">{title}</h2>
      {description ? <p className="mt-4 text-body-lg text-muted leading-relaxed">{description}</p> : null}
    </Reveal>
  );
}