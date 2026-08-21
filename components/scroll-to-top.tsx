"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import { useDeviceCapabilities } from "@/hooks/use-device-capabilities";

const SHOW_AFTER_SCROLL_PX = 600;

export function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);
  const { isLowEnd } = useDeviceCapabilities();

  useEffect(() => {
    let rafId: number | null = null;

    const update = () => {
      rafId = null;
      setVisible(window.scrollY > SHOW_AFTER_SCROLL_PX);
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: isLowEnd ? "auto" : "smooth" });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll back to top"
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.9 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-5 right-5 z-[80] grid h-11 w-11 place-items-center rounded-full border border-subtle bg-surface text-foreground shadow-lg hover:border-accent hover:text-accent sm:bottom-6 sm:right-6"
        >
          <ArrowUp className="h-5 w-5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
