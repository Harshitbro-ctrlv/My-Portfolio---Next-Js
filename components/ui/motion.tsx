"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { PropsWithChildren, ReactNode } from "react";
import React, { useRef } from "react";
import { cn } from "@/lib/utils";
import { useDeviceCapabilities } from "@/hooks/use-device-capabilities";

const EASE = [0.16, 1, 0.3, 1] as const;

/* -------------------------------------------------------------------------- */
/*  Reveal — the default entrance                                             */
/* -------------------------------------------------------------------------- */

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
      transition={{ duration: 0.55, ease: EASE, delay: Math.min(delay, 0.24) }}
    >
      {children}
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Stagger                                                                   */
/* -------------------------------------------------------------------------- */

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
      transition={{ duration: 0.45, ease: EASE, delay: totalDelay }}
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

/* -------------------------------------------------------------------------- */
/*  LineReveal — display type rising out of its own baseline                  */
/* -------------------------------------------------------------------------- */

export function LineReveal({
  lines,
  className,
  lineClassName,
  delay = 0,
  as: Tag = "h2",
}: {
  lines: ReactNode[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  as?: "h1" | "h2" | "h3" | "p" | "div";
}) {
  const prefersReducedMotion = useReducedMotion();
  const { isLowEnd } = useDeviceCapabilities();
  const shouldAnimate = !prefersReducedMotion && !isLowEnd;

  return (
    <Tag className={className}>
      {lines.map((line, index) => (
        <span key={index} className="block overflow-hidden pb-[0.06em]">
          {shouldAnimate ? (
            <motion.span
              className={cn("block", lineClassName)}
              initial={{ y: "110%" }}
              whileInView={{ y: "0%" }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.9, ease: EASE, delay: delay + index * 0.08 }}
            >
              {line}
            </motion.span>
          ) : (
            <span className={cn("block", lineClassName)}>{line}</span>
          )}
        </span>
      ))}
    </Tag>
  );
}

/* -------------------------------------------------------------------------- */
/*  SectionHeader — index, label, and the hairline that carries the grid       */
/* -------------------------------------------------------------------------- */

export function SectionHeader({
  index,
  label,
  meta,
  className,
}: {
  index: string;
  label: string;
  meta?: string;
  className?: string;
}) {
  return (
    <Reveal className={className}>
      <div className="flex items-baseline justify-between gap-4 border-t border-line pt-4">
        <p className="meta text-fg">
          <span className="text-accent">{index}</span>
          <span className="px-2 text-faint">/</span>
          {label}
        </p>
        {meta ? <p className="meta-sm text-faint">{meta}</p> : null}
      </div>
    </Reveal>
  );
}

/* -------------------------------------------------------------------------- */
/*  Magnetic — pointer-reactive nudge, desktop only                           */
/* -------------------------------------------------------------------------- */

export function Magnetic({
  children,
  strength = 0.18,
  className,
}: PropsWithChildren<{ strength?: number; className?: string }>) {
  const ref = useRef<HTMLSpanElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { isLowEnd, isMobile } = useDeviceCapabilities();
  const enabled = !prefersReducedMotion && !isLowEnd && !isMobile;

  const onMove = (event: React.MouseEvent<HTMLSpanElement>) => {
    const node = ref.current;
    if (!node || !enabled) return;

    const rect = node.getBoundingClientRect();
    const x = (event.clientX - (rect.left + rect.width / 2)) * strength;
    const y = (event.clientY - (rect.top + rect.height / 2)) * strength;
    node.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  const onLeave = () => {
    const node = ref.current;
    if (!node) return;
    node.style.transform = "translate3d(0, 0, 0)";
  };

  return (
    <span
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={cn("inline-block will-change-transform", className)}
      style={{ transition: "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)" }}
    >
      {children}
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/*  Legacy heading — kept so older markup keeps compiling                      */
/* -------------------------------------------------------------------------- */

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
      <p className="meta text-accent">{eyebrow}</p>
      <h2 className="display mt-4 text-display-md text-fg">{title}</h2>
      {description ? <p className="prose-lead mt-4">{description}</p> : null}
    </Reveal>
  );
}
