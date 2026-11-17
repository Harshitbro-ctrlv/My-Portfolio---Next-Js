import Link from "next/link";
import { primaryStack, supportingTools } from "@/lib/site-content";
import { Reveal } from "@/components/ui/motion";
import { PreviewHeader } from "@/components/home/preview-header";

/**
 * Home — the primary stack, named. The interactive breakdown and the full
 * supporting toolkit are on `/skills`.
 */
export function HomeSkills() {
  return (
    <section className="section relative">
      <div className="shell">
        <PreviewHeader index="03" label="Skills" href="/skills" cta="Full toolkit" />

        <Reveal className="mt-8">
          <h2 className="display max-w-[24ch] text-[clamp(2.1rem,6.4vw,4.5rem)] text-fg">
            Six things I build with, and <span className="display-italic text-accent">what for</span>.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-x-10 gap-y-12 md:mt-16 md:grid-cols-12">
          <div className="md:col-span-7">
            <dl className="border-t border-line-soft">
              {primaryStack.map((entry, index) => (
                <Reveal key={entry.name} delay={Math.min(index * 0.04, 0.2)}>
                  <div className="grid grid-cols-[2rem_1fr] items-baseline gap-x-4 border-b border-line-soft py-4 sm:grid-cols-[2rem_11rem_1fr]">
                    <dt className="meta-sm text-faint">{String(index + 1).padStart(2, "0")}</dt>
                    <dd className="display text-[clamp(1.4rem,3.2vw,2rem)] text-fg">{entry.name}</dd>
                    <dd className="col-span-2 text-sm leading-relaxed text-muted sm:col-span-1">{entry.note}</dd>
                  </div>
                </Reveal>
              ))}
            </dl>
          </div>

          {/* A glance at the supporting groups in a glass card */}
          <Reveal delay={0.08} className="md:col-span-4 md:col-start-9">
            <div className="glass-card rounded-2xl p-6 border border-glass-border">
              <p className="meta text-faint">Also working with</p>
              <ul className="mt-4 divide-y divide-glass-border-subtle">
                {supportingTools.map((group) => (
                  <li key={group.title} className="flex items-baseline justify-between gap-4 py-3">
                    <span className="meta-sm text-fg">{group.title}</span>
                    <span className="glass-badge meta-sm text-accent">
                      {String(group.items.length).padStart(2, "0")}
                    </span>
                  </li>
                ))}
              </ul>
              <Link
                href="/skills"
                data-cursor-label="View"
                className="meta link-swipe mt-6 inline-block text-fg hover:text-accent"
              >
                See the whole toolkit →
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
