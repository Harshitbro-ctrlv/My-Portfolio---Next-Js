"use client";

import { useState, useEffect, useRef } from "react";
import { ArrowTopRightOnSquareIcon } from "@heroicons/react/24/outline";
import { leetcodeStats as defaultStats } from "@/lib/profile";
import { Reveal } from "@/components/ui/motion";
import { useDeviceCapabilities } from "@/hooks/use-device-capabilities";

interface LeetcodeStats {
  username: string;
  profileUrl: string;
  totalSolved: number;
  easy: number;
  medium: number;
  hard: number;
  totalEasy: number;
  totalMedium: number;
  totalHard: number;
  activeDays: number;
  maxStreak: number;
  rank: string;
  recentProblems: string[];
}

const focusAreas = [
  "Strings",
  "Arrays",
  "Two Pointers",
  "Sliding Window",
  "Stack",
  "Palindrome",
  "Hashing",
  "C++",
  "Python",
];

export function LeetCode() {
  const [leetcodeStats, setLeetcodeStats] = useState<LeetcodeStats>(defaultStats);
  const { isLowEnd } = useDeviceCapabilities();
  const intervalIdRef = useRef<number | null>(null);
  const isMountedRef = useRef(true);

  useEffect(() => {
    isMountedRef.current = true;

    async function fetchLeetcodeData() {
      // Skip fetch if tab is hidden to save resources
      if (document.hidden) return;

      try {
        const response = await fetch("/api/leetcode?username=mish123_harshit", {
          cache: "no-store"
        });
        if (response.ok) {
          const data = await response.json();
          if (isMountedRef.current) {
            setLeetcodeStats(data);
          }
        }
      } catch (error) {
        console.error("Failed to fetch LeetCode stats:", error);
      }
    }

    fetchLeetcodeData();
    const intervalMs = isLowEnd ? 30 * 60 * 1000 : 15 * 60 * 1000;
    intervalIdRef.current = window.setInterval(fetchLeetcodeData, intervalMs);

    // Pause/resume on visibility change
    const handleVisibilityChange = () => {
      if (!document.hidden) {
        // Tab became visible, fetch immediately
        fetchLeetcodeData();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      isMountedRef.current = false;
      if (intervalIdRef.current) {
        window.clearInterval(intervalIdRef.current);
      }
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [isLowEnd]);

  const easyPct = leetcodeStats.totalEasy > 0 ? Math.round((leetcodeStats.easy / leetcodeStats.totalEasy) * 100) : 0;
  const mediumPct = leetcodeStats.totalMedium > 0 ? Math.round((leetcodeStats.medium / leetcodeStats.totalMedium) * 100) : 0;
  const hardPct = leetcodeStats.totalHard > 0 ? Math.round((leetcodeStats.hard / leetcodeStats.totalHard) * 100) : 0;

  return (
    <section id="leetcode" className="py-20 sm:py-28 content-auto-lg">
      <div className="section-shell">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-accent mb-4">
            Algorithm
          </p>
          <h2 className="text-display-sm font-light tracking-tight text-foreground sm:text-display-md text-balance">
            How I practice problem solving.
          </h2>
          <p className="mt-4 text-body-md text-muted max-w-xl">
            Consistent daily practice focused on pattern recognition, clean implementation, and understanding the why behind each solution.
          </p>
        </Reveal>

        <Reveal delay={0.06}>
          <div className="mt-12 grid gap-8 lg:grid-cols-[1.2fr_1fr]">
            {/* Main Stats Card */}
            <article className="bg-surface border border-subtle rounded-xl overflow-hidden">
              <header className="px-6 py-5 border-b border-subtle flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent mb-1">@{leetcodeStats.username}</p>
                  <h3 className="text-heading-md font-medium text-foreground">LeetCode Activity</h3>
                </div>
                <a
                  href={leetcodeStats.profileUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-muted hover:text-accent transition-colors flex items-center gap-1"
                  aria-label="View LeetCode Profile"
                >
                  <ArrowTopRightOnSquareIcon className="h-5 w-5" />
                  <span className="font-mono text-[11px] text-muted">Profile</span>
                </a>
              </header>

              <div className="p-6 space-y-8">
                {/* Primary Metrics */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
                  <div className="text-center sm:text-left">
                    <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted mb-1">Solved</p>
                    <p className="text-display-sm font-light tracking-tight text-foreground">{leetcodeStats.totalSolved}</p>
                  </div>
                  <div className="text-center sm:text-left">
                    <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted mb-1">Global Rank</p>
                    <p className="text-heading-lg font-medium text-foreground">#{leetcodeStats.rank}</p>
                  </div>
                  <div className="text-center sm:text-left">
                    <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted mb-1">Active Days</p>
                    <p className="text-heading-md font-medium text-foreground">{leetcodeStats.activeDays}</p>
                  </div>
                  <div className="text-center sm:text-left">
                    <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted mb-1">Max Streak</p>
                    <p className="text-heading-md font-medium text-foreground">{leetcodeStats.maxStreak}</p>
                  </div>
                </div>

                {/* Difficulty Breakdown */}
                <div className="border-t border-subtle pt-6">
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted mb-4">Difficulty Distribution</h4>
                  <dl className="space-y-4">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <dt className="font-medium text-sm text-foreground">Easy</dt>
                        <dd className="font-mono text-sm text-muted">{leetcodeStats.easy} / {leetcodeStats.totalEasy}</dd>
                      </div>
                      <div className="h-1.5 bg-subtle rounded-full overflow-hidden">
                        <div
                          className="h-full bg-accent transition-all duration-500 ease-out"
                          style={{ width: `${easyPct}%` }}
                        />
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <dt className="font-medium text-sm text-foreground">Medium</dt>
                        <dd className="font-mono text-sm text-muted">{leetcodeStats.medium} / {leetcodeStats.totalMedium}</dd>
                      </div>
                      <div className="h-1.5 bg-subtle rounded-full overflow-hidden">
                        <div
                          className="h-full bg-accent transition-all duration-500 ease-out"
                          style={{ width: `${mediumPct}%` }}
                        />
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <dt className="font-medium text-sm text-foreground">Hard</dt>
                        <dd className="font-mono text-sm text-muted">{leetcodeStats.hard} / {leetcodeStats.totalHard}</dd>
                      </div>
                      <div className="h-1.5 bg-subtle rounded-full overflow-hidden">
                        <div
                          className="h-full bg-accent transition-all duration-500 ease-out"
                          style={{ width: `${hardPct}%` }}
                        />
                      </div>
                    </div>
                  </dl>
                </div>
              </div>
            </article>

            {/* Focus Areas + Philosophy */}
            <article className="space-y-6">
              <div className="bg-surface border border-subtle rounded-xl p-6">
                <h4 className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted mb-4">Focus Areas</h4>
                <div className="flex flex-wrap gap-2">
                  {focusAreas.map((tag) => (
                    <span key={tag} className="px-2.5 py-1 rounded font-mono text-[10px] text-muted bg-subtle border border-subtle">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-surface border border-subtle rounded-xl p-6">
                <h4 className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted mb-3">Approach</h4>
                <p className="text-body-sm text-muted leading-relaxed">
                  Prioritize understanding patterns over memorizing solutions. Write clean, readable code first — optimize after. Review and refactor every solved problem.
                </p>
              </div>

              {leetcodeStats.recentProblems.length > 0 && (
                <div className="bg-surface border border-subtle rounded-xl p-6">
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted mb-3">Recent</h4>
                  <ul className="space-y-2">
                    {leetcodeStats.recentProblems.slice(0, 4).map((problem, i) => (
                      <li key={i} className="flex items-center gap-2 text-body-sm text-muted">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent/50 flex-shrink-0" />
                        <span className="truncate">{problem}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </article>
          </div>
        </Reveal>
      </div>
    </section>
  );
}