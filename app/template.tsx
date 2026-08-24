"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * Route transition.
 *
 * `template.tsx` sits inside the layout and re-mounts per navigation, so the
 * chrome (nav, cursor, grain, Lenis) stays put while only the page crossfades.
 *
 * Opacity only, deliberately. A `transform` here would make this element the
 * containing block for everything below it and break the hero's sticky pin —
 * the 270-frame canvas is positioned against the document scroll. Opacity
 * carries the transition without touching layout or positioning.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: reduced ? 0 : 0.28, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
