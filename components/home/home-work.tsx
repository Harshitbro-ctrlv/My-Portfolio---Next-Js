import Link from "next/link";
import { workItems } from "@/lib/site-content";
import { Reveal } from "@/components/ui/motion";
import { WorkPlate } from "@/components/work/work-plate";
import { PreviewHeader } from "@/components/home/preview-header";

/**
 * Home — the three case studies as openings. The full write-ups, the case
 * panels and the rest of the repositories are on `/projects`.
 */
export function HomeWork() {
  const [lead, ...rest] = workItems;

  return (
    <section className="section relative">
      <div className="shell">
        <PreviewHeader index="02" label="Projects" href="/projects" cta="All projects" />

        <Reveal className="mt-8">
          <h2 className="display max-w-[20ch] text-[clamp(2.1rem,6.4vw,4.5rem)] text-fg">
            Selected work, with the{" "}
            <span className="display-italic text-accent">reasoning</span> left in.
          </h2>
        </Reveal>

        {/* The anchor project, full measure. */}
        <Reveal className="mt-14 md:mt-20">
          <article className="group">
            <Link
              href={`/projects/${lead.slug}`}
              data-cursor-label="Read"
              className="block focus-visible:outline-offset-8"
            >
              <div className="flex items-baseline justify-between gap-4 border-t border-line pt-4">
                <p className="meta text-fg">
                  <span className="text-accent">{lead.index}</span>
                  <span className="px-2 text-faint">/</span>
                  Featured
                </p>
                <p className="meta-sm text-faint">{lead.year}</p>
              </div>

              <h3 className="display mt-6 text-[clamp(2.25rem,8vw,6rem)] leading-[0.95] text-fg transition-colors duration-300 group-hover:text-accent">
                {lead.title}
              </h3>

              <div className="relative mt-6 md:mt-10">
                <WorkPlate
                  src={lead.image}
                  alt={`${lead.title} — project preview`}
                  aspect="aspect-[4/3] sm:aspect-[16/9]"
                  sizes="(min-width: 1440px) 1344px, 100vw"
                  strength={44}
                />
                <div aria-hidden className="plate-caption">
                  <p className="meta">{lead.category}</p>
                  <p className="meta-sm shrink-0">Case study →</p>
                </div>
              </div>
            </Link>

            <div className="mt-8 grid gap-x-10 gap-y-6 md:grid-cols-12">
              <p className="prose-lead max-w-[52ch] text-fg-soft md:col-span-6">{lead.summary}</p>
              <p className="meta text-fg-soft md:col-span-5 md:col-start-8">
                {lead.technologies.join(" · ")}
              </p>
            </div>
          </article>
        </Reveal>

        {/* The other two, side by side. */}
        <div className="mt-16 grid gap-x-10 gap-y-14 md:mt-24 md:grid-cols-2">
          {rest.map((item, index) => (
            <Reveal key={item.slug} delay={index * 0.06}>
              <article className="group">
                <Link
                  href={`/projects/${item.slug}`}
                  data-cursor-label="Read"
                  className="block focus-visible:outline-offset-8"
                >
                  <div className="flex items-baseline justify-between gap-4 border-t border-line pt-4">
                    <p className="meta text-fg">
                      <span className="text-accent">{item.index}</span>
                      <span className="px-2 text-faint">/</span>
                      {item.category.split(" / ")[0]}
                    </p>
                    <p className="meta-sm text-faint">{item.year}</p>
                  </div>

                  <div className="relative mt-6">
                    <WorkPlate
                      src={item.image}
                      alt={`${item.title} — project preview`}
                      aspect="aspect-[4/3]"
                      sizes="(min-width: 768px) 46vw, 90vw"
                      strength={28}
                    />
                  </div>

                  <h3 className="display mt-6 text-[clamp(1.6rem,3.4vw,2.5rem)] leading-tight text-fg transition-colors duration-300 group-hover:text-accent">
                    {item.title}
                  </h3>
                </Link>

                <p className="mt-3 max-w-[46ch] text-sm leading-relaxed text-muted">
                  {item.summary}
                </p>
                <Link
                  href={`/projects/${item.slug}`}
                  data-cursor-label="Read"
                  className="meta link-swipe mt-5 inline-block text-fg"
                >
                  Case study →
                </Link>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16 md:mt-20">
          <Link
            href="/projects"
            data-cursor-label="View"
            className="btn-secondary"
          >
            Every project
            <span aria-hidden>→</span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
