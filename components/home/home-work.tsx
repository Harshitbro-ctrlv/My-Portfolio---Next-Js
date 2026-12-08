import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { workItems } from "@/lib/site-content";

export function HomeWork() {
  return (
    <section aria-labelledby="work-title" className="section border-t border-line bg-surface">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="work-title" className="display text-display-lg">
            Selected work
          </h2>
          <Link href="/projects" className="btn-secondary">
            All projects <span aria-hidden>→</span>
          </Link>
        </div>
        <div className="mt-8 grid gap-x-6 gap-y-9 md:mt-12 md:grid-cols-3">
          {workItems.map((project) => (
            <article key={project.slug}>
              <Link href={`/projects/${project.slug}`} className="project-link block rounded-lg">
                <div className="project-preview">
                  <Image src={project.image} alt="" fill sizes="(min-width: 768px) 31vw, 92vw" />
                </div>
                <p className="mt-4 text-xs text-muted">{project.category}</p>
                <div className="mt-2 flex items-start justify-between gap-3">
                  <h3 className="text-xl font-medium leading-tight tracking-tight text-fg">{project.title}</h3>
                  <ArrowUpRight size={18} aria-hidden className="mt-1 shrink-0 text-accent" />
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
