"use client";

import Link from "next/link";
import { Reveal } from "@/components/ui/motion";
import { PreviewHeader } from "@/components/home/preview-header";
import { useLeetcodeStats } from "@/hooks/use-leetcode-stats";

/**
 * Home — the practice log at a glance. Same hook as `/leetcode`, so the two
 * can never show different numbers, and the same rule applies: a tile only
 * renders when the source actually has a value for it.
 */
export function HomeLeetcode() {
  const { stats, isLive } = useLeetcodeStats();

  const tiles = [
    { label: "Solved", value: String(stats.totalSolved) },
    { label: "Easy", value: String(stats.easy) },
    { label: "Medium", value: String(stats.medium) },
    { label: "Hard", value: String(stats.hard) },
  ];

  return (
    <section className="section relative">
      <div className="shell">
        <PreviewHeader index="05" label="LeetCode" href="/leetcode" cta="Full breakdown" />

        <div className="mt-8 grid gap-x-10 gap-y-10 md:grid-cols-12">
          <Reveal className="md:col-span-6">
            <h2 className="display max-w-[18ch] text-[clamp(2.1rem,6.4vw,4.5rem)] text-fg">
              Keeping the{" "}
              <span className="display-italic text-accent">fundamentals</span> sharp.
            </h2>
            <p className="prose-lead mt-6 max-w-[48ch]">
              C++ and Python, worked through problem by problem. The full difficulty
              split, streak and focus areas are on the LeetCode page.
            </p>
            <p className="meta-sm mt-4 flex items-center gap-2 text-faint">
              <span
                aria-hidden
                className={`inline-block h-1.5 w-1.5 rounded-full ${isLive ? "bg-accent" : "bg-faint"}`}
              />
              {isLive ? "Live from LeetCode" : "Last-known snapshot"}
            </p>
            <Link
              href="/leetcode"
              data-cursor-label="View"
              className="meta link-swipe mt-8 inline-block text-fg"
            >
              See the practice log →
            </Link>
          </Reveal>

          <Reveal delay={0.08} className="md:col-span-5 md:col-start-8">
            <dl className="grid grid-cols-2 gap-px border border-line-soft bg-line-soft">
              {tiles.map((tile) => (
                <div key={tile.label} className="bg-bg p-5">
                  <dt className="meta-sm text-faint">{tile.label}</dt>
                  <dd className="num mt-2 text-[clamp(1.6rem,4.5vw,2.4rem)] leading-none text-fg">
                    {tile.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
