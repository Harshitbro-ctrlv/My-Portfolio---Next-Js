import Link from "next/link";
import { experienceItems } from "@/lib/site-content";
import { Reveal } from "@/components/ui/motion";
import { PreviewHeader } from "@/components/home/preview-header";

/**
 * Home — current roles only, as a flat readout. The expandable timeline and the
 * education entries are on `/experience`.
 */
export function HomeExperience() {
  return (
    <section className="section relative">
      <div className="shell">
        <PreviewHeader index="04" label="Experience" href="/experience" cta="Full timeline" />

        <div className="mt-8 grid gap-x-10 gap-y-10 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <h2 className="display max-w-[16ch] text-[clamp(2.1rem,6.4vw,4.5rem)] text-fg">
              Where I&rsquo;ve been{" "}
              <span className="display-italic text-accent">working</span>.
            </h2>
            <Link
              href="/experience"
              data-cursor-label="View"
              className="meta link-swipe mt-8 inline-block text-fg"
            >
              Work &amp; education →
            </Link>
          </Reveal>

          <div className="md:col-span-6 md:col-start-7">
            <ol className="border-t border-line">
              {experienceItems.map((item, index) => (
                <Reveal key={`${item.title}-${item.period}`} delay={Math.min(index * 0.06, 0.2)}>
                  <li className="grid grid-cols-1 gap-x-4 gap-y-1.5 border-b border-line-soft py-5 sm:grid-cols-[8.5rem_1fr]">
                    <p className="meta-sm text-accent sm:pt-1.5">{item.period}</p>
                    <div>
                      <p className="display text-[clamp(1.25rem,3.2vw,1.85rem)] text-fg">
                        {item.title}
                      </p>
                      <p className="mt-1 text-sm text-muted">{item.organization}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
