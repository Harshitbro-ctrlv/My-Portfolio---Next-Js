"use client";

import { useEffect, useRef, useState } from "react";

type Variant = "dot" | "ring" | "label" | "native";

const LERP = 0.2;

/**
 * Desktop-only pointer companion. Hidden entirely on touch, for reduced
 * motion, and over text inputs (where the native caret cursor matters).
 */
export function Cursor() {
  const outerRef = useRef<HTMLDivElement>(null);
  const targetRef = useRef({ x: -100, y: -100 });
  const currentRef = useRef({ x: -100, y: -100 });
  const rafRef = useRef<number | null>(null);

  const [enabled, setEnabled] = useState(false);
  const [variant, setVariant] = useState<Variant>("dot");
  const [label, setLabel] = useState("");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setEnabled(finePointer && !reduced);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const root = document.documentElement;
    root.classList.add("has-custom-cursor");

    const onMove = (event: PointerEvent) => {
      targetRef.current = { x: event.clientX, y: event.clientY };
      if (!visible) setVisible(true);

      const node = (event.target as Element | null)?.closest?.(
        "a, button, [role='button'], input, textarea, select, [data-cursor-label]"
      );

      if (!node) {
        setVariant("dot");
        setLabel("");
        return;
      }

      const tag = node.tagName.toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select") {
        setVariant("native");
        setLabel("");
        return;
      }

      const cursorLabel = node.getAttribute("data-cursor-label");
      if (cursorLabel) {
        setVariant("label");
        setLabel(cursorLabel);
        return;
      }

      setVariant("ring");
      setLabel("");
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    const loop = () => {
      const current = currentRef.current;
      const target = targetRef.current;

      current.x += (target.x - current.x) * LERP;
      current.y += (target.y - current.y) * LERP;

      if (outerRef.current) {
        outerRef.current.style.transform = `translate3d(${current.x}px, ${current.y}px, 0)`;
      }

      rafRef.current = requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    document.addEventListener("pointerenter", onEnter);
    rafRef.current = requestAnimationFrame(loop);

    return () => {
      root.classList.remove("has-custom-cursor", "cursor-native");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("pointerenter", onEnter);
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
    // `visible` is read only to avoid redundant state writes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled]);

  // Give text fields their caret back.
  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.toggle("cursor-native", variant === "native");
  }, [enabled, variant]);

  if (!enabled) return null;

  return (
    <div ref={outerRef} aria-hidden className="hm-cursor-root">
      <div
        className="hm-cursor"
        data-variant={variant}
        data-visible={visible ? "true" : "false"}
      >
        <span className="hm-cursor-label">{label}</span>
      </div>
    </div>
  );
}
