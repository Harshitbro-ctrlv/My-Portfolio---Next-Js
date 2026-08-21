"use client";

import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Bars3Icon, XMarkIcon, MoonIcon, SunIcon, DocumentTextIcon } from "@heroicons/react/24/outline";
import { useMemo, useState } from "react";
import { navItems, profile } from "@/lib/profile";
import { cn } from "@/lib/utils";
import { useActiveSection } from "@/hooks/use-active-section";
import { useTheme } from "@/components/theme-provider";
import { useScrollY } from "@/components/scroll-manager";
import { useDeviceCapabilities } from "@/hooks/use-device-capabilities";
import { useReducedMotion } from "framer-motion";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme, mounted } = useTheme();
  const active = useActiveSection(useMemo(() => navItems.map((item) => item.href), []));
  const scrollY = useScrollY();
  const prefersReducedMotion = useReducedMotion();
  const { isLowEnd, isMobile } = useDeviceCapabilities();

  const isDark = theme === "dark";
  const scrolled = scrollY > 8;

  // Use CSS animations on low-end devices instead of Framer Motion
  const shouldAnimate = !prefersReducedMotion && !isLowEnd && !isMobile;

  const handleNavClick = (href: string) => {
    if (href.startsWith("#")) {
      const targetId = href.slice(1);
      if (!targetId || targetId === "hero") {
        window.scrollTo({ top: 0, behavior: shouldAnimate ? "smooth" : "instant" });
      } else {
        const target = document.getElementById(targetId);
        if (target) {
          const targetTop = target.getBoundingClientRect().top + window.scrollY - 64;
          window.scrollTo({ top: targetTop, behavior: shouldAnimate ? "smooth" : "instant" });
        }
      }
    }
    setOpen(false);
  };

  return (
    <>
      <header
        className={cn(
          "fixed left-0 right-0 top-0 z-50 transition-all duration-300",
          scrolled ? "bg-background/80 backdrop-blur-md border-b border-subtle" : "bg-transparent"
        )}
        style={{ willChange: "transform, opacity" }}
      >
        <nav aria-label="Primary navigation" className="section-shell mx-auto flex h-14 items-center justify-between px-4">
          <Link
            href="#"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: shouldAnimate ? "smooth" : "instant" }); }}
            className="group flex items-center gap-2.5"
            aria-label={`${profile.name} home`}
          >
            <div className="relative h-8 w-8 overflow-hidden rounded-full border border-accent/40 shadow-sm ring-2 ring-accent/20 group-hover:ring-accent/40 transition-all">
              <Image
                src={profile.avatar}
                alt={profile.name}
                fill
                sizes="32px"
                className="object-cover"
                priority
              />
            </div>
            <span className="hidden text-sm font-medium text-foreground sm:block">{profile.name}</span>
          </Link>

          <div className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <button
                key={item.href}
                type="button"
                onClick={() => handleNavClick(item.href)}
                className={cn(
                  "relative rounded-md px-3 py-1.5 text-sm font-medium transition-colors duration-200",
                  active === item.href
                    ? "text-foreground"
                    : "text-muted hover:text-foreground"
                )}
              >
                {active === item.href && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 w-6 bg-accent rounded-full transition-all duration-300 ease-out" />
                )}
                <span>{item.label}</span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <Link
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden btn btn-primary px-4 py-1.5 text-sm gap-1.5 md:inline-flex"
              aria-label="View Resume"
            >
              <DocumentTextIcon className="h-4 w-4" />
              <span>Resume</span>
            </Link>

            <button
              className="rounded-md p-2 text-muted hover:bg-subtle hover:text-foreground transition-colors"
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              disabled={!mounted}
            >
              {isDark ? <SunIcon className="h-5 w-5" /> : <MoonIcon className="h-5 w-5" />}
            </button>

            <button
              className="md:hidden rounded-md p-2 text-muted hover:bg-subtle hover:text-foreground transition-colors"
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label="Open navigation"
              aria-expanded={open}
              aria-controls="mobile-navigation"
            >
              {open ? <XMarkIcon className="h-5 w-5" /> : <Bars3Icon className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Navigation - CSS-based on low-end, Framer Motion on capable devices */}
      {shouldAnimate ? (
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              id="mobile-navigation"
              className="fixed left-0 right-0 top-14 z-40 bg-background border-b border-subtle md:hidden overflow-hidden"
            >
              <div className="section-shell px-4 py-4 flex flex-col gap-1">
                {navItems.map((item) => (
                  <button
                    key={item.href}
                    type="button"
                    onClick={() => handleNavClick(item.href)}
                    className={cn(
                      "flex items-center w-full rounded-md px-4 py-3 text-sm font-medium text-left transition-colors",
                      active === item.href
                        ? "bg-accent/10 text-accent"
                        : "text-muted hover:bg-subtle hover:text-foreground"
                    )}
                  >
                    {item.label}
                  </button>
                ))}
                <hr className="my-2 border-subtle" />
                <Link
                  href={profile.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary w-full justify-center gap-2"
                >
                  <DocumentTextIcon className="h-4 w-4" />
                  <span>Resume</span>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      ) : (
        <AnimatePresence>
          {open && (
            <div
              id="mobile-navigation"
              className="fixed left-0 right-0 top-14 z-40 bg-background border-b border-subtle md:hidden overflow-hidden animate-fade-in-up"
              style={{ animationDelay: "0.05s" }}
            >
              <div className="section-shell px-4 py-4 flex flex-col gap-1">
                {navItems.map((item) => (
                  <button
                    key={item.href}
                    type="button"
                    onClick={() => handleNavClick(item.href)}
                    className={cn(
                      "flex items-center w-full rounded-md px-4 py-3 text-sm font-medium text-left transition-colors",
                      active === item.href
                        ? "bg-accent/10 text-accent"
                        : "text-muted hover:bg-subtle hover:text-foreground"
                    )}
                  >
                    {item.label}
                  </button>
                ))}
                <hr className="my-2 border-subtle" />
                <Link
                  href={profile.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary w-full justify-center gap-2"
                >
                  <DocumentTextIcon className="h-4 w-4" />
                  <span>Resume</span>
                </Link>
              </div>
            </div>
          )}
        </AnimatePresence>
      )}
    </>
  );
}