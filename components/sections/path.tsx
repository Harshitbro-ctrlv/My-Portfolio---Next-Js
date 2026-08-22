import { certificationItems, educationItems, experienceItems } from "@/lib/site-content";
import { Reveal, SectionHeader } from "@/components/ui/motion";
import { TimelineList } from "@/components/path/timeline-list";

export function Path() {
  return (
    <section id="path" className="section relative">
      <div className="shell">
        <SectionHeader index="04" label="Path" meta="2023 → 2026" />

        <Reveal className="mt-10 md:mt-14">
          <h2 className="display max-w-[24ch] text-[clamp(1.9rem,5.4vw,3.5rem)] text-fg">
            Three years of learning in public, one commit at a time.
          </h2>
        </Reveal>

        <div className="mt-14 md:mt-20">
          <Reveal>
            <p className="meta text-faint">Experience</p>
          </Reveal>
          <Reveal delay={0.05} className="mt-5">
            <TimelineList items={experienceItems} idPrefix="experience" />
          </Reveal>
        </div>

        {/* Education and certificates carry less weight than the work above —
            same grid, smaller type, no disclosure needed. */}
        <div className="mt-16 grid gap-x-10 gap-y-12 md:mt-24 md:grid-cols-12">
          <Reveal className="md:col-span-6">
            <p className="meta text-faint">Education</p>
            <dl className="mt-5 border-t border-line">
              {educationItems.map((item) => (
                <div key={item.title} className="border-b border-line-soft py-4">
                  <dt className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <span className="text-base text-fg">{item.title}</span>
                    <span className="meta-sm shrink-0 text-faint">{item.period}</span>
                  </dt>
                  <dd className="mt-1 text-sm text-muted">{item.organization}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.06} className="md:col-span-5 md:col-start-8">
            <p className="meta text-faint">Certificates</p>
            <dl className="mt-5 border-t border-line">
              {certificationItems.map((item) => (
                <div key={item.title} className="border-b border-line-soft py-4">
                  <dt className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <span className="text-sm text-fg">{item.title}</span>
                    <span className="meta-sm shrink-0 text-faint">{item.period}</span>
                  </dt>
                  <dd className="mt-1 text-sm text-muted">{item.issuer}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
