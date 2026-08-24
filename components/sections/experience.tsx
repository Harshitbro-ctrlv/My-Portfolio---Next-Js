import { educationItems, experienceItems } from "@/lib/site-content";
import { Reveal, SectionHeader } from "@/components/ui/motion";
import { TimelineList } from "@/components/path/timeline-list";

/** The `/experience` page body — work first, then education. Owns the `<h1>`. */
export function Experience() {
  return (
    <section id="experience" className="section relative">
      <div className="shell">
        <SectionHeader index="04" label="Experience" meta="2023 → 2026" />

        <Reveal className="mt-10 md:mt-14">
          <h1 className="display max-w-[24ch] text-[clamp(2.1rem,6.4vw,4.5rem)] text-fg">
            Three years of learning in public, one{" "}
            <span className="display-italic text-accent">commit</span> at a time.
          </h1>
        </Reveal>

        <div className="mt-14 md:mt-20">
          <Reveal>
            <div className="flex items-baseline justify-between gap-4 border-t border-line pt-4">
              <h2 className="meta text-fg">Work</h2>
              <p className="meta-sm text-faint">
                {String(experienceItems.length).padStart(2, "0")} roles
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.05} className="mt-5">
            <TimelineList items={experienceItems} idPrefix="experience" />
          </Reveal>
        </div>

        <div className="mt-16 md:mt-24">
          <Reveal>
            <div className="flex items-baseline justify-between gap-4 border-t border-line pt-4">
              <h2 className="meta text-fg">Education</h2>
              <p className="meta-sm text-faint">
                {String(educationItems.length).padStart(2, "0")} entries
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.05} className="mt-5">
            <TimelineList items={educationItems} idPrefix="education" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
