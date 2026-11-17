"use client";

import { useTheme } from "@/components/theme-provider";
import { cn } from "@/lib/utils";

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggleTheme, mounted } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      disabled={!mounted}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      className={cn(
        "group inline-flex items-center gap-2.5 rounded-full px-2.5 py-1 transition-all duration-250",
        "bg-glass-bg-subtle border border-glass-border shadow-sm hover:border-accent hover:shadow-glass",
        "backdrop-blur-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
        className
      )}
    >
      {/* Liquid Glass track and knob */}
      <span
        aria-hidden
        className="relative block h-3.5 w-7 rounded-full bg-fg/15 p-0.5 transition-colors group-hover:bg-fg/20"
      >
        <span
          className={cn(
            "block h-2.5 w-2.5 rounded-full bg-accent shadow-sm transition-transform duration-300 ease-out-expo",
            isDark ? "translate-x-3.5" : "translate-x-0"
          )}
        />
      </span>
      <span className="meta-sm hidden text-fg/70 transition-opacity group-hover:text-fg sm:inline">
        {mounted ? (isDark ? "Dark" : "Light") : " "}
      </span>
    </button>
  );
}
