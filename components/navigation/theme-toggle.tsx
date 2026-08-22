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
      className={cn("group inline-flex items-center gap-2.5 py-1.5", className)}
    >
      {/* A track and a knob in currentColor — no chrome, reads as a state. */}
      <span aria-hidden className="relative block h-3 w-[26px]">
        <span className="absolute inset-y-[5px] left-0 right-0 rounded-full bg-current opacity-30" />
        <span
          className="absolute top-0 h-3 w-3 rounded-full bg-current transition-transform duration-300 ease-out-expo"
          style={{ transform: isDark ? "translateX(14px)" : "translateX(0)" }}
        />
      </span>
      <span className="meta-sm hidden opacity-60 transition-opacity group-hover:opacity-100 sm:inline">
        {mounted ? (isDark ? "Dark" : "Light") : " "}
      </span>
    </button>
  );
}
