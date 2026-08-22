"use client";

import { useEffect, useRef, useState } from "react";
import { leetcodeStats as fallbackStats } from "@/lib/profile";
import { focusAreas, labNote } from "@/lib/site-content";
import { Reveal, SectionHeader } from "@/components/ui/motion";
import { useDeviceCapabilities } from "@/hooks/use-device-capabilities";

interface LeetcodeStats {
  username: string;
  profileUrl: string;
  totalSolved: number;
  easy: number;
  medium: number;
  hard: number;
  recentProblems: string[];
}

/**
 * Problem solving, framed as practice rather than as a scoreboard. The live
 * LeetCode integration is kept — it just reports the shape of the practice
 * (what difficulty, what problems) instead of a rank.
 */
export function Lab() {
  const [stats, setStats] = useState<LeetcodeStats>(fallbackStats);
  const { isLowEnd } = useDeviceCapabilities();
  const intervalIdRef = useRef<number | null>(null);
  const isMountedRef = useRef(true);

  useEffect(() => {
    isMountedRef.current = true;

    async function fetchLeetcodeData() {
      if (document.hidden) return;

      try {
        const response = await fetch("/api/leetcode?username=mish123_harshit", {
          cache: "no-store",
        });
        if (!response.ok) return;
        const data = await response.json();
        if (isMountedRef.current) setStats(data);
      } catch {
        // Static fallback data is already rendered — nothing to do.
      }
    }

    fetchLeetcodeData();
    const intervalMs = isLowEnd ? 30 * 60 * 1000 : 15 * 60 * 1000;
    intervalIdRef.current = window.setInterval(fetchLeetcodeData, intervalMs);

    const onVisibility = () => {
      if (!document.hidden) fetchLeetcodeData();
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      isMountedRef.current = false;
      if (intervalIdRef.current) window.clearInterval(intervalIdRef.current);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [isLowEnd]);

  const solved = Math.max(1, stats.easy + stats.medium + stats.hard);
  const mix = [
    { label: "Easy", value: stats.easy },
    { label: "Medium", value: stats.medium },
    { label: "Hard", value: stats.hard },
  ];

  return (
    <section id="lab" className="section relative">
      <div className="shell">
        <SectionHeader index="05" label="Lab" meta="C++ / Python" />

        <div className="mt-10 grid gap-x-10 gap-y-14 md:mt-16 md:grid-cols-12">
          <div className="md:col-span-6">
            <Reveal>
              <h2 className="display max-w-[18ch] text-[clamp(2rem,5.8vw,3.75rem)] text-fg">
                Problem solving, as a{" "}
                <span className="display-italic text-accent">practice</span>.
              </h2>
              <p className="prose-lead mt-6 max-w-[46ch]">{labNote}</p>
            </Reveal>

            {/* Live counts, reported as a distribution of my own practice. */}
            <Reveal delay={0.06} className="mt-10">
              <div className="flex items-baseline justify-between gap-4 border-t border-line pt-4">
                <p className="meta text-faint">Practice log</p>
                <a
                  href={stats.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-label="Open"
                  className="meta link-swipe text-muted"
                >
                  @{stats.username} ↗
                </a>
              </div>

              <div className="mt-5 flex items-end gap-8">
                <p className="num text-[clamp(3rem,9vw,5rem)] leading-[0.85] text-fg">
                  {stats.totalSolved}
                </p>
                <p className="meta-sm pb-2 text-faint">
                  problems
                  <br />
                  solved
                </p>
              </div>

              <dl className="mt-6 space-y-3">
                {mix.map((entry) => (
                  <div key={entry.label} className="flex items-center gap-4">
                    <dt className="meta-sm w-16 shrink-0 text-muted">{entry.label}</dt>
                    <dd className="flex flex-1 items-center gap-3">
                      <span className="h-px flex-1 bg-line">
                        <span
                          className="block h-px origin-left bg-accent transition-transform duration-700 ease-out-expo"
                          style={{ transform: `scaleX(${entry.value / solved})` }}
                        />
                      </span>
                      <span className="num w-6 shrink-0 text-right text-sm text-fg-soft">
                        {entry.value}
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          <div className="md:col-span-5 md:col-start-8">
            <Reveal>
              <p className="meta text-faint">Focus areas</p>
              <dl className="mt-5 border-t border-line">
                {focusAreas.map((area) => (
                  <div
                    key={area.name}
                    className="group grid grid-cols-[9rem_1fr] gap-x-4 border-b border-line-soft py-3.5"
                  >
                    <dt className="text-sm text-fg transition-colors group-hover:text-accent">
                      {area.name}
                    </dt>
                    <dd className="text-sm leading-relaxed text-muted">{area.note}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            {stats.recentProblems.length > 0 && (
              <Reveal delay={0.06} className="mt-12">
                <p className="meta text-faint">Recently worked through</p>
                <ol className="mt-5 border-t border-line">
                  {stats.recentProblems.slice(0, 4).map((problem, index) => (
                    <li
                      key={problem}
                      className="flex items-baseline gap-4 border-b border-line-soft py-3"
                    >
                      <span className="meta-sm shrink-0 text-faint">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="text-sm text-fg-soft">{problem}</span>
                    </li>
                  ))}
                </ol>
              </Reveal>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
