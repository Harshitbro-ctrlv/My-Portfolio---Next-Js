import { moreProjects, workItems } from "@/lib/site-content";
import { profile } from "@/lib/profile";
import { Reveal } from "@/components/ui/motion";
import { ArrowUpRight } from "@/components/ui/arrow-up-right";
import { WorkFeatured } from "@/components/work/work-featured";
import { WorkOffset } from "@/components/work/work-offset";
import { WorkSplit } from "@/components/work/work-split";

const LAYOUTS = {
  featured: WorkFeatured,
  offset: WorkOffset,
  split: WorkSplit,
} as const;

/** The `/projects` page body. Owns the page's `<h1>`. */
export function Work() {
  return (
    <section id="work" className="section relative">
      <div className="shell">
        <Reveal>
          <div className="flex items-baseline justify-between gap-4 border-t border-line pt-4">
            <p className="meta text-fg">
              <span className="text-accent">02</span>
              <span className="px-2 text-faint">/</span>
              Projects
            </p>
            <p className="meta-sm text-faint">
              {String(workItems.length).padStart(2, "0")} case studies
            </p>
          </div>
          <h1 className="display mt-8 max-w-[20ch] text-[clamp(2.1rem,6.4vw,4.5rem)] text-fg">
            Selected work, with the{" "}
            <span className="display-italic text-accent">reasoning</span> left in.
          </h1>
        </Reveal>

        <div className="mt-20 space-y-28 md:mt-28 md:space-y-40">
          {workItems.map((item) => {
            const Layout = LAYOUTS[item.layout];
            return <Layout key={item.slug} item={item} />;
          })}
        </div>

        {/* The rest of the repositories — listed rather than staged, so the
            featured three keep their weight. */}
        <Reveal className="mt-28 md:mt-40">
          <div className="flex items-baseline justify-between gap-4 border-t border-line pt-4">
            <p className="meta text-fg">See more projects</p>
            <p className="meta-sm text-faint">
              {String(moreProjects.length).padStart(2, "0")} repositories
            </p>
          </div>

          <ul className="mt-8">
            {moreProjects.map((project) => (
              <li key={project.href}>
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-label="Code"
                  className="group grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 border-b border-line-soft py-4 sm:grid-cols-[14rem_1fr_auto]"
                >
                  <span className="text-base text-fg transition-colors group-hover:text-accent sm:text-[1.0625rem]">
                    {project.name}
                  </span>
                  <span className="order-last col-span-2 text-sm leading-relaxed text-muted sm:order-none sm:col-span-1">
                    {project.note}
                  </span>
                  <span
                    aria-hidden
                    className="text-faint transition-transform group-hover:translate-x-1"
                  >
                    <ArrowUpRight className="h-3 w-3" />
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor-label="Open"
            className="meta link-swipe mt-8 inline-flex items-center gap-1.5 text-fg"
          >
            All repositories on GitHub
            <ArrowUpRight />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
