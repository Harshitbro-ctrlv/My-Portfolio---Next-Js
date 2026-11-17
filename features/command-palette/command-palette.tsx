"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUp,
  ExternalLink,
  FileText,
  Github,
  Linkedin,
  Moon,
  Search,
  Sun,
  Terminal,
  type LucideIcon
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Home } from "lucide-react";
import { profile } from "@/lib/profile";
import { HOME_ROUTE, navRoutes } from "@/lib/navigation";
import { useTheme } from "@/components/theme-provider";
import { useScrollTo } from "@/hooks/use-scroll-to";
import { useScrollLock } from "@/hooks/use-scroll-lock";
import { useFocusTrap } from "@/hooks/use-focus-trap";
import { cn } from "@/lib/utils";

interface Command {
  id: string;
  category: "Navigate" | "Links" | "Actions";
  label: string;
  sublabel?: string;
  icon?: LucideIcon;
  action: () => void;
  external?: boolean;
}

export function CommandPalette({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const { theme, toggleTheme } = useTheme();
  const scrollTo = useScrollTo();
  const router = useRouter();
  const reduced = useReducedMotion();

  const isDark = theme === "dark";

  const commands: Command[] = useMemo(
    () => [
      {
        id: "home",
        category: "Navigate" as const,
        label: "Home",
        sublabel: "00 — /",
        icon: Home,
        action: () => router.push(HOME_ROUTE)
      },
      ...navRoutes.map((route) => ({
        id: route.href,
        category: "Navigate" as const,
        label: route.label,
        sublabel: `${route.index} — ${route.href}`,
        action: () => router.push(route.href)
      })),
      {
        id: "github",
        category: "Links",
        label: "GitHub",
        sublabel: "github.com/Harshitbro-ctrlv",
        icon: Github,
        external: true,
        action: () => window.open(profile.github, "_blank", "noopener,noreferrer")
      },
      {
        id: "linkedin",
        category: "Links",
        label: "LinkedIn",
        sublabel: "Connect",
        icon: Linkedin,
        external: true,
        action: () => window.open(profile.linkedin, "_blank", "noopener,noreferrer")
      },
      {
        id: "leetcode",
        category: "Links",
        label: "LeetCode",
        sublabel: "leetcode.com/u/mish123_harshit",
        icon: Terminal,
        external: true,
        action: () => window.open(profile.leetcode, "_blank", "noopener,noreferrer")
      },
      {
        id: "resume",
        category: "Links",
        label: "Résumé",
        sublabel: "PDF",
        icon: FileText,
        external: true,
        action: () => window.open(profile.resume, "_blank", "noopener,noreferrer")
      },
      {
        id: "theme",
        category: "Actions",
        label: isDark ? "Switch to light" : "Switch to dark",
        sublabel: "Theme",
        icon: isDark ? Sun : Moon,
        action: toggleTheme
      },
      {
        id: "top",
        category: "Actions",
        label: "Back to top",
        sublabel: "Scroll",
        icon: ArrowUp,
        action: () => scrollTo("top")
      }
    ],
    [isDark, scrollTo, toggleTheme, router]
  );

  const filtered = useMemo(() => {
    if (!query.trim()) return commands;
    const q = query.toLowerCase();
    return commands.filter(
      (command) =>
        command.label.toLowerCase().includes(q) ||
        command.sublabel?.toLowerCase().includes(q) ||
        command.category.toLowerCase().includes(q)
    );
  }, [commands, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setSelectedIndex(0);
    const timer = window.setTimeout(() => inputRef.current?.focus(), 40);
    return () => window.clearTimeout(timer);
  }, [open]);

  // Freeze the page behind the dialog.
  useScrollLock(open);
  useFocusTrap(dialogRef, open);

  /* Anything that scrolls has to wait for the dialog to close, because the page
     is locked while it is up and the browser would drop the scroll. Links are
     the exception: `window.open` outside the original click would be treated as
     an unsolicited popup, so those fire immediately. */
  const pendingRef = useRef<(() => void) | null>(null);

  const run = useCallback(
    (command: Command) => {
      if (command.external) command.action();
      else pendingRef.current = command.action;
      onOpenChange(false);
    },
    [onOpenChange]
  );

  useEffect(() => {
    if (open) return;

    const pending = pendingRef.current;
    if (!pending) return;

    pendingRef.current = null;
    pending();
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onOpenChange(false);
      } else if (event.key === "ArrowDown") {
        event.preventDefault();
        setSelectedIndex((previous) => (previous < filtered.length - 1 ? previous + 1 : 0));
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        setSelectedIndex((previous) => (previous > 0 ? previous - 1 : filtered.length - 1));
      } else if (event.key === "Enter" && filtered.length > 0) {
        event.preventDefault();
        const selected = filtered[selectedIndex];
        if (selected) run(selected);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, filtered, selectedIndex, onOpenChange, run]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-modal flex items-start justify-center bg-bg-deep/60 p-4 pt-20 backdrop-blur-md sm:pt-28"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onClick={() => onOpenChange(false)}
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-glass-border bg-glass-bg shadow-glass backdrop-blur-2xl backdrop-saturate-180"
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: -12, scale: 0.98 }}
            animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: reduced ? 0.12 : 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-glass-border-subtle px-4 py-3.5">
              <Search aria-hidden size={16} className="shrink-0 text-accent" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Jump to a section, open a link…"
                aria-label="Search commands"
                className="w-full bg-transparent text-sm text-fg placeholder:text-faint focus:outline-none"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="meta-sm shrink-0 rounded-full bg-fg/10 px-2 py-0.5 text-faint transition-colors hover:text-fg"
                >
                  Clear
                </button>
              ) : null}
            </div>

            <div className="max-h-[22rem] overflow-y-auto p-2">
              {filtered.length > 0 ? (
                <ul className="space-y-1">
                  {filtered.map((command, index) => {
                    const Icon = command.icon;
                    const isSelected = index === selectedIndex;
                    return (
                      <li key={command.id}>
                        <button
                          type="button"
                          onClick={() => run(command)}
                          onMouseEnter={() => setSelectedIndex(index)}
                          className={cn(
                            "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-all duration-150",
                            isSelected ? "bg-accent-soft text-fg shadow-sm" : "text-fg-soft hover:bg-glass-bg-subtle"
                          )}
                        >
                          <span
                            className={cn(
                              "grid w-5 h-5 shrink-0 place-items-center rounded-lg transition-colors",
                              isSelected ? "text-accent bg-accent/15" : "text-faint bg-fg/5"
                            )}
                          >
                            {Icon ? <Icon aria-hidden size={13} /> : <span className="meta-sm">/</span>}
                          </span>
                          <span className="min-w-0 flex-1 truncate">
                            <span className="block truncate text-sm font-medium text-fg">{command.label}</span>
                            {command.sublabel ? (
                              <span className="meta-sm block truncate text-faint">{command.sublabel}</span>
                            ) : null}
                          </span>
                          {command.external ? (
                            <ExternalLink aria-hidden size={12} className="shrink-0 text-faint" />
                          ) : null}
                          <span className="meta-sm shrink-0 text-faint">{command.category}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <p className="px-4 py-10 text-center text-sm text-muted">Nothing matches &ldquo;{query}&rdquo;</p>
              )}
            </div>

            <div className="flex items-center justify-between gap-4 border-t border-glass-border-subtle bg-glass-bg-subtle px-4 py-2.5">
              <p className="meta-sm text-faint">HM — Index</p>
              <p className="meta-sm flex gap-3 text-faint">
                <span>↑↓ move</span>
                <span>↵ open</span>
                <span>esc close</span>
              </p>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
