"use client";

import Image from "next/image";
import { profile } from "@/lib/profile";
import { about } from "@/lib/site-content";
import { LineReveal, Reveal, SectionHeader } from "@/components/ui/motion";

/** The `/about` page body. Owns the page's `<h1>`. */
export function About() {
  return (
    <section id="about" className="section relative">
      <div className="shell">
        <SectionHeader index="01" label="About" meta="Lucknow, IN" />

        {/* The statement carries the page — set in the display face, broken
            by hand so the line endings are intentional at every width. */}
        <LineReveal
          as="h1"
          className="display mt-10 max-w-[22ch] text-[clamp(2.1rem,7.2vw,5.25rem)] text-fg sm:mt-14 md:max-w-[26ch]"
          lines={[
            <>I build web applications</>,
            <>end to end — interface,</>,
            <>
              API and <span className="display-italic text-accent">data model</span>.
            </>
          ]}
        />

        <div className="mt-14 grid gap-12 md:mt-20 md:grid-cols-12 md:gap-x-10">
          {/* Portrait — grayscale until hover, same treatment as the work plates. */}
          <Reveal className="group md:col-span-5 lg:col-span-4">
            <div className="plate rounded-2xl overflow-hidden border border-glass-border shadow-glass aspect-[4/5] w-full max-w-[22rem] md:max-w-none">
              <Image
                src={profile.avatar}
                alt={`${profile.name}, full-stack developer`}
                width={720}
                height={900}
                sizes="(min-width: 768px) 34vw, 88vw"
                className="plate-img"
              />
              <span aria-hidden className="plate-tint" />
            </div>
            <div className="mt-4 flex items-baseline justify-between gap-4 border-t border-line-soft pt-3">
              <p className="meta-sm text-muted">{profile.name}</p>
              <p className="meta-sm text-faint">BCA / 2024—2026</p>
            </div>
          </Reveal>

          <div className="md:col-span-7 md:col-start-6 lg:col-span-6 lg:col-start-7">
            <Reveal delay={0.06}>
              <div className="space-y-6">
                {about.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)} className="prose-lead max-w-[54ch]">
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>

            {/* Currently — a status readout in a glass card */}
            <Reveal delay={0.1} className="mt-12">
              <div className="glass-card rounded-2xl p-6 sm:p-7 border border-glass-border">
                <p className="meta flex items-center gap-2 text-faint">
                  <span aria-hidden className="status-dot inline-block h-1.5 w-1.5 rounded-full bg-accent" />
                  Currently
                </p>
                <dl className="mt-4 divide-y divide-glass-border-subtle">
                  {about.now.map((entry) => (
                    <div key={entry.key} className="grid grid-cols-[5.5rem_1fr] gap-x-4 py-3.5 sm:grid-cols-[7rem_1fr]">
                      <dt className="meta-sm pt-[0.2rem] text-accent">{entry.key}</dt>
                      <dd className="text-sm leading-relaxed text-fg-soft">{entry.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
