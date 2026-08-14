"use client";

import { AnimatePresence, motion } from "framer-motion";
import { 
  Briefcase, 
  Code2, 
  GraduationCap, 
  Mail, 
  Search, 
  User, 
  ExternalLink, 
  Sun, 
  Moon, 
  ArrowUp,
  FileText,
  Github,
  Linkedin,
  Terminal
} from "lucide-react";
import { useEffect, useState, useMemo, useRef } from "react";
import { profile } from "@/lib/profile";

interface CommandItem {
  id: string;
  category: "Navigation" | "Links" | "Actions";
  label: string;
  sublabel?: string;
  icon: any;
  action: () => void;
  external?: boolean;
}

export function CommandPalette({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const toggleTheme = () => {
    const isDark = document.documentElement.classList.contains("dark");
    const nextDark = !isDark;
    const theme = nextDark ? "dark" : "light";
    const themeColor = nextDark ? "#090909" : "#F5F4EF";
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.setAttribute("data-theme-lock", "true");
    document.documentElement.classList.toggle("dark", nextDark);
    document.documentElement.style.colorScheme = nextDark ? "dark" : "light";
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", themeColor);
  };

  const commands: CommandItem[] = useMemo(() => [
    {
      id: "about",
      category: "Navigation",
      label: "About Me",
      sublabel: "Background, philosophy & current focus",
      icon: User,
      action: () => {
        document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
      },
    },
    {
      id: "projects",
      category: "Navigation",
      label: "Work & Projects",
      sublabel: "Selected full-stack web applications",
      icon: Code2,
      action: () => {
        document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
      },
    },
    {
      id: "experience",
      category: "Navigation",
      label: "Experience & Education",
      sublabel: "Internships, degrees and certifications",
      icon: Briefcase,
      action: () => {
        document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" });
      },
    },
    {
      id: "skills",
      category: "Navigation",
      label: "Skills & Toolkit",
      sublabel: "MERN stack, TypeScript, AI tools",
      icon: GraduationCap,
      action: () => {
        document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" });
      },
    },
    {
      id: "contact",
      category: "Navigation",
      label: "Contact Me",
      sublabel: "Send a message or get in touch",
      icon: Mail,
      action: () => {
        document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
      },
    },
    {
      id: "github",
      category: "Links",
      label: "GitHub Profile",
      sublabel: "github.com/Harshitbro-ctrlv",
      icon: Github,
      external: true,
      action: () => {
        window.open(profile.github, "_blank");
      },
    },
    {
      id: "linkedin",
      category: "Links",
      label: "LinkedIn Profile",
      sublabel: "Connect on LinkedIn",
      icon: Linkedin,
      external: true,
      action: () => {
        window.open(profile.linkedin, "_blank");
      },
    },
    {
      id: "resume",
      category: "Links",
      label: "View Resume",
      sublabel: "Download / preview PDF",
      icon: FileText,
      external: true,
      action: () => {
        window.open(profile.resume, "_blank");
      },
    },
    {
      id: "leetcode",
      category: "Links",
      label: "LeetCode Stats",
      sublabel: "leetcode.com/u/mish123_harshit",
      icon: Terminal,
      external: true,
      action: () => {
        window.open(profile.leetcode, "_blank");
      },
    },
    {
      id: "theme",
      category: "Actions",
      label: "Toggle Dark / Light Theme",
      sublabel: "Switch visual appearance",
      icon: Moon,
      action: toggleTheme,
    },
    {
      id: "top",
      category: "Actions",
      label: "Scroll to Top",
      sublabel: "Return to hero screen",
      icon: ArrowUp,
      action: () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      },
    },
  ], []);

  const filteredCommands = useMemo(() => {
    if (!query.trim()) return commands;
    const q = query.toLowerCase();
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.sublabel?.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q)
    );
  }, [commands, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setSelectedIndex(0);
      setTimeout(() => {
        inputRef.current?.focus();
      }, 50);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onOpenChange(false);
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          prev < filteredCommands.length - 1 ? prev + 1 : 0
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          prev > 0 ? prev - 1 : filteredCommands.length - 1
        );
      } else if (e.key === "Enter" && filteredCommands.length > 0) {
        e.preventDefault();
        const selected = filteredCommands[selectedIndex];
        if (selected) {
          selected.action();
          onOpenChange(false);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, filteredCommands, selectedIndex, onOpenChange]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[100] flex items-start justify-center p-4 pt-16 sm:pt-24 bg-black/75 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onClick={() => onOpenChange(false)}
        >
          <motion.div
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-subtle bg-surface text-foreground shadow-2xl ring-1 ring-black/10 dark:ring-white/10"
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Search Input Bar */}
            <div className="flex items-center gap-3 border-b border-subtle px-4 py-3.5">
              <Search className="h-5 w-5 text-accent flex-shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or search..."
                className="w-full bg-transparent text-base font-medium text-foreground placeholder:text-muted focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="rounded px-1.5 py-0.5 text-xs text-muted hover:text-foreground font-mono"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Results List */}
            <div className="max-h-80 overflow-y-auto p-2 space-y-1">
              {filteredCommands.length > 0 ? (
                filteredCommands.map((item, index) => {
                  const Icon = item.icon;
                  const isSelected = index === selectedIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        item.action();
                        onOpenChange(false);
                      }}
                      onMouseEnter={() => setSelectedIndex(index)}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-all ${
                        isSelected
                          ? "bg-accent/15 text-foreground ring-1 ring-accent/30"
                          : "text-muted hover:bg-subtle hover:text-foreground"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={`grid h-8 w-8 place-items-center rounded-lg border transition-colors ${
                            isSelected
                              ? "bg-accent/20 border-accent/40 text-accent"
                              : "bg-subtle border-subtle text-muted"
                          }`}
                        >
                          <Icon size={16} />
                        </div>
                        <div className="truncate">
                          <p className="text-sm font-medium text-foreground truncate">
                            {item.label}
                          </p>
                          {item.sublabel && (
                            <p className="text-[11px] text-muted truncate font-mono">
                              {item.sublabel}
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        {item.external && (
                          <ExternalLink size={14} className="text-muted" />
                        )}
                        <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-subtle text-muted">
                          {item.category}
                        </span>
                      </div>
                    </button>
                  );
                })
              ) : (
                <div className="p-8 text-center text-sm text-muted">
                  No commands found matching &ldquo;{query}&rdquo;
                </div>
              )}
            </div>

            {/* Modal Footer with DaisyUI style shortcut key tags & DaisyUI badge */}
            <div className="flex items-center justify-between border-t border-subtle px-4 py-2.5 bg-subtle/40 text-xs text-muted">
              {/* DaisyUI Powered Logo Badge */}
              <div className="flex items-center gap-1.5 font-mono text-[11px]">
                <svg className="h-3.5 w-3.5 text-[#1AD1A5]" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.2" />
                  <circle cx="12" cy="12" r="3" fill="currentColor" />
                  <path d="M12 2v3M12 19v3M2 12h3M19 12h3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
                <span className="text-[#1AD1A5] font-semibold">daisyUI</span>
              </div>

              {/* DaisyUI KBD Controls */}
              <div className="flex items-center gap-2 font-mono text-[11px]">
                <span className="flex items-center gap-1">
                  <kbd className="kbd kbd-xs bg-surface border border-subtle text-foreground px-1.5 py-0.5 rounded">↑↓</kbd>
                  <span>navigate</span>
                </span>
                <span className="flex items-center gap-1">
                  <kbd className="kbd kbd-xs bg-surface border border-subtle text-foreground px-1.5 py-0.5 rounded">↵</kbd>
                  <span>select</span>
                </span>
                <span className="flex items-center gap-1">
                  <kbd className="kbd kbd-xs bg-surface border border-subtle text-foreground px-1.5 py-0.5 rounded">esc</kbd>
                  <span>close</span>
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
