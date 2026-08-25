import Link from "next/link";
import { about } from "@/lib/site-content";
import { LineReveal, Reveal } from "@/components/ui/motion";
import { PreviewHeader } from "@/components/home/preview-header";

/**
 * Home — the short version of who I am. The full statement, portrait and
 * "currently" readout live on `/about`.
 */
export function HomeIntro() {
  return (
    <section className="section relative">
      <div className="shell">
        <PreviewHeader index="01" label="About" href="/about" cta="Read more" />

        <LineReveal
          as="h2"
          className="display mt-10 max-w-[22ch] text-[clamp(2.1rem,7.2vw,5.25rem)] text-fg sm:mt-14 md:max-w-[26ch]"
          lines={[
            <> I build web applications </>,
            <> end to end — interface, </>,
            <>
              API and <span className="display-italic text-accent">data model</span>.
            </>,
          ]}
        />

        <div className="mt-12 grid gap-x-10 gap-y-8 md:mt-16 md:grid-cols-12">
          <Reveal delay={0.06} className="md:col-span-7">
            <p className="prose-lead max-w-[54ch]">{about.paragraphs[0]}</p>
            <Link
              href="/about"
              data-cursor-label="Read"
              className="meta link-swipe mt-8 inline-block text-fg"
            >
              More about me →
            </Link>
          </Reveal>

          {/* A trimmed status readout — the full list is on /about. */}
          <Reveal delay={0.1} className="md:col-span-4 md:col-start-9">
            <p className="meta flex items-center gap-2 text-faint">
              <span aria-hidden className="status-dot inline-block h-1 w-1 rounded-full bg-accent" />
              Currently
            </p>
            <dl className="mt-4">
              {about.now.slice(0, 2).map((entry) => (
                <div key={entry.key} className="border-t border-line-soft py-3.5">
                  <dt className="meta-sm text-accent">{entry.key}</dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-fg-soft">{entry.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
