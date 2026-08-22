import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { absoluteUrl } from "@/lib/utils";
import { workItems, workBySlug } from "@/lib/site-content";
import { ThemeToggle } from "@/components/navigation/theme-toggle";
import { Footer } from "@/components/footer";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return workItems.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = workBySlug(slug);

  if (!item) return { title: "Project not found" };

  return {
    title: item.title,
    description: item.summary,
    openGraph: {
      title: item.title,
      description: item.summary,
      url: absoluteUrl(`/projects/${item.slug}`),
      images: [{ url: item.image, width: 1200, height: 630, alt: item.title }],
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: item.title,
      description: item.summary,
      images: [item.image],
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const item = workBySlug(slug);

  if (!item) notFound();

  const others = workItems.filter((entry) => entry.slug !== slug);

  return (
    <>
      {/* A deliberately thinner header than the home page — this is a reading
          surface, so the only chrome is the way back and the theme. */}
      <header className="sticky top-0 z-nav border-b border-line bg-bg/85 backdrop-blur-md">
        <div className="shell flex h-14 items-center justify-between gap-4">
          <Link href="/#work" className="meta group inline-flex items-center gap-2 text-fg">
            <span aria-hidden className="inline-block transition-transform group-hover:-translate-x-1">
              ←
            </span>
            Index
          </Link>
          <div className="flex items-center gap-6">
            <p className="meta-sm hidden text-faint sm:block">
              Case study
              <span className="px-2">/</span>
              <span className="text-accent">{item.index}</span>
            </p>
            <ThemeToggle className="text-fg" />
          </div>
        </div>
      </header>

      <main id="main-content">
        <article className="section pt-12 md:pt-16">
          <div className="shell">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-t border-line pt-4">
              <p className="meta text-fg">
                <span className="text-accent">{item.index}</span>
                <span className="px-2 text-faint">/</span>
                {item.category}
              </p>
              <p className="meta-sm text-faint">{item.year}</p>
            </div>

            <h1 className="display mt-8 text-display-2xl text-fg">
              {item.titleLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h1>

            <div className="mt-8 grid gap-x-10 gap-y-8 md:mt-12 md:grid-cols-12">
              <p className="prose-lead max-w-[52ch] text-fg-soft md:col-span-6">{item.summary}</p>

              <dl className="flex flex-col gap-4 md:col-span-5 md:col-start-8">
                <div>
                  <dt className="meta-sm text-faint">Stack</dt>
                  <dd className="meta mt-1.5 text-fg-soft">{item.technologies.join(" · ")}</dd>
                </div>
                <div>
                  <dt className="meta-sm text-faint">Links</dt>
                  <dd className="mt-1.5 flex flex-wrap items-center gap-x-6 gap-y-2">
                    {item.live ? (
                      <a
                        href={item.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="meta link-swipe text-fg"
                      >
                        Live site ↗
                      </a>
                    ) : null}
                    <a
                      href={item.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="meta link-swipe text-muted"
                    >
                      Source ↗
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="plate mt-12 aspect-[4/3] sm:aspect-[16/9] md:mt-16">
              <Image
                src={item.image}
                alt={`${item.title} — project preview`}
                fill
                priority
                className="plate-img"
                sizes="(min-width: 1440px) 1344px, 100vw"
              />
            </div>

            {/* On a dedicated page the case study is the content, so the panels
                are open rather than collapsed. */}
            <div className="mt-20 space-y-16 md:mt-28 md:space-y-24">
              {item.panels.map((panel, index) => (
                <section key={panel.label} className="grid gap-x-10 gap-y-5 md:grid-cols-12">
                  <div className="md:col-span-3">
                    <p className="meta text-fg">
                      <span className="text-accent">{String(index + 1).padStart(2, "0")}</span>
                      <span className="px-2 text-faint">/</span>
                      {panel.label}
                    </p>
                  </div>

                  <div className="md:col-span-8 md:col-start-5">
                    {panel.body ? (
                      <p className="text-[1.0625rem] leading-relaxed text-fg-soft md:text-[1.1875rem]">
                        {panel.body}
                      </p>
                    ) : null}

                    {panel.items ? (
                      <ul className={panel.body ? "mt-6 space-y-3" : "space-y-3"}>
                        {panel.items.map((entry) => (
                          <li key={entry} className="flex gap-4 border-t border-line-soft pt-3">
                            <span aria-hidden className="mt-2.5 h-px w-3 shrink-0 bg-accent" />
                            <span className="text-sm leading-relaxed text-muted">{entry}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </article>

        <section className="section border-t border-line pt-12 md:pt-16">
          <div className="shell">
            <p className="meta text-faint">More work</p>

            <ul className="mt-10 grid gap-12 sm:grid-cols-2 sm:gap-10">
              {others.map((other) => (
                <li key={other.slug}>
                  <Link href={`/projects/${other.slug}`} className="group block">
                    <div className="plate aspect-[16/10]">
                      <Image
                        src={other.image}
                        alt={`${other.title} — project preview`}
                        fill
                        className="plate-img"
                        sizes="(min-width: 640px) 46vw, 100vw"
                      />
                      <span aria-hidden className="plate-tint" />
                    </div>
                    <div className="mt-5 flex items-baseline justify-between gap-4">
                      <h2 className="display text-[clamp(1.5rem,3.4vw,2.25rem)] text-fg transition-colors group-hover:text-accent">
                        {other.title}
                      </h2>
                      <p className="meta-sm shrink-0 text-faint">{other.year}</p>
                    </div>
                    <p className="meta-sm mt-2 text-faint">{other.category}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
