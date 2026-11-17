"use client";

import { focusAreas, labNote } from "@/lib/site-content";
import { Reveal, SectionHeader } from "@/components/ui/motion";
import { ArrowUpRight } from "@/components/ui/arrow-up-right";
import { useLeetcodeStats } from "@/hooks/use-leetcode-stats";

/**
 * The `/leetcode` page.
 *
 * Every number here is real: the live route is queried on mount and the static
 * snapshot in `lib/profile.ts` renders until it answers (and if it fails). No
 * figure is fabricated — a field simply doesn't render when the source has no
 * value for it.
 */
export function LeetCode() {
  const { stats, isLive } = useLeetcodeStats();

  const solvedForMix = Math.max(1, stats.easy + stats.medium + stats.hard);
  const mix = [
    { label: "Easy", value: stats.easy, total: stats.totalEasy },
    { label: "Medium", value: stats.medium, total: stats.totalMedium },
    { label: "Hard", value: stats.hard, total: stats.totalHard }
  ];

  const summary = [
    { label: "Solved", value: String(stats.totalSolved) },
    stats.rank && stats.rank !== "N/A" ? { label: "Global rank", value: `#${stats.rank}` } : null,
    stats.activeDays !== undefined ? { label: "Active days", value: String(stats.activeDays) } : null,
    stats.maxStreak !== undefined ? { label: "Max streak", value: `${stats.maxStreak}d` } : null
  ].filter(Boolean) as { label: string; value: string }[];

  return (
    <section id="leetcode" className="section relative">
      <div className="shell">
        <SectionHeader index="05" label="LeetCode" meta="C++ / Python" />

        <div className="mt-10 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-3 sm:mt-14">
          <Reveal>
            <h1 className="display max-w-[18ch] text-[clamp(2.1rem,6.4vw,4.5rem)] text-fg">
              Problem solving, as a <span className="display-italic text-accent">practice</span>.
            </h1>
          </Reveal>
          <Reveal delay={0.05}>
            <a
              href={stats.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor-label="Open"
              className="meta link-swipe inline-flex items-center gap-1 text-fg"
            >
              @{stats.username}
              <ArrowUpRight />
            </a>
          </Reveal>
        </div>

        <Reveal delay={0.05} className="mt-6">
          <p className="prose-lead max-w-[52ch]">{labNote}</p>
          <p className="meta-sm mt-3 flex items-center gap-2 text-faint">
            <span
              aria-hidden
              className={`inline-block h-1.5 w-1.5 rounded-full ${isLive ? "bg-accent" : "bg-faint"}`}
            />
            {isLive ? "Live from LeetCode" : "Last-known snapshot — awaiting live data"}
          </p>
        </Reveal>

        {/* Headline figures */}
        <Reveal delay={0.08} className="mt-12 md:mt-16">
          <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {summary.map((entry) => (
              <div key={entry.label} className="glass-card rounded-2xl p-5 border border-glass-border">
                <dt className="meta-sm text-faint">{entry.label}</dt>
                <dd className="num mt-2 text-[clamp(1.75rem,5vw,2.75rem)] leading-none text-fg">{entry.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <div className="mt-14 grid gap-8 md:mt-20 md:grid-cols-12">
          {/* Difficulty breakdown */}
          <div className="md:col-span-6">
            <Reveal>
              <div className="glass-card rounded-2xl p-6 sm:p-7 border border-glass-border">
                <p className="meta text-faint">Solved by difficulty</p>
                <dl className="mt-6 space-y-5">
                  {mix.map((entry) => (
                    <div key={entry.label}>
                      <div className="flex items-baseline justify-between gap-4">
                        <dt className="meta-sm text-muted">{entry.label}</dt>
                        <dd className="num text-sm text-fg-soft">
                          {entry.value}
                          {entry.total ? <span className="text-faint"> / {entry.total}</span> : null}
                        </dd>
                      </div>
                      <span className="mt-2 block h-1 w-full overflow-hidden rounded-full bg-fg/10">
                        <span
                          className="block h-full rounded-full origin-left bg-accent transition-transform duration-700 ease-out-expo"
                          style={{ transform: `scaleX(${entry.value / solvedForMix})` }}
                        />
                      </span>
                    </div>
                  ))}
                </dl>

                {stats.recentProblems.length > 0 && (
                  <div className="mt-10 border-t border-glass-border-subtle pt-6">
                    <p className="meta text-faint">Recently worked through</p>
                    <ol className="mt-4 divide-y divide-glass-border-subtle">
                      {stats.recentProblems.slice(0, 4).map((problem, index) => (
                        <li key={problem} className="flex items-baseline gap-4 py-3">
                          <span className="meta-sm shrink-0 text-accent">{String(index + 1).padStart(2, "0")}</span>
                          <span className="text-sm text-fg-soft">{problem}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}
              </div>
            </Reveal>
          </div>

          {/* Focus areas */}
          <div className="md:col-span-6">
            <Reveal delay={0.06}>
              <div className="glass-card rounded-2xl p-6 sm:p-7 border border-glass-border">
                <p className="meta text-faint">Focus areas</p>
                <dl className="mt-4 divide-y divide-glass-border-subtle">
                  {focusAreas.map((area) => (
                    <div key={area.name} className="group grid grid-cols-[8.5rem_1fr] gap-x-4 py-3.5">
                      <dt className="text-sm font-medium text-fg transition-colors group-hover:text-accent">
                        {area.name}
                      </dt>
                      <dd className="text-sm leading-relaxed text-muted">{area.note}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-6 border-t border-glass-border-subtle pt-4">
                  <a
                    href={stats.profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor-label="Open"
                    className="meta link-swipe inline-flex items-center gap-1.5 text-fg hover:text-accent"
                  >
                    Full profile on LeetCode
                    <ArrowUpRight />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
