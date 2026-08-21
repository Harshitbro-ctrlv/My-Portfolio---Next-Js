import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeftIcon, ArrowTopRightOnSquareIcon } from "@heroicons/react/24/outline";
import { projects } from "@/lib/profile";
import { absoluteUrl } from "@/lib/utils";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      url: absoluteUrl(`/projects/${project.slug}`),
      images: [{ url: project.image, width: 1200, height: 630, alt: project.title }],
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.description,
      images: [project.image],
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-subtle bg-surface/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="section-shell py-4">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-muted hover:text-accent transition-colors group"
          >
            <ArrowLeftIcon className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
            <span className="text-sm font-medium">Back to Projects</span>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="section-shell">
          <div className="mb-8">
            <h1 className="text-display-md font-light tracking-tight text-foreground mb-4 sm:text-display-lg">
              {project.title}
            </h1>
            <p className="text-body-lg text-muted max-w-3xl">
              {project.longDescription || project.description}
            </p>
          </div>

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-2 mb-8">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 rounded-lg bg-subtle border border-subtle text-sm font-medium text-foreground"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Links */}
          <div className="flex flex-wrap gap-3 mb-12">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
                View Code
              </a>
            )}
            {project.demo && project.demo !== "#" && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <ArrowTopRightOnSquareIcon className="h-5 w-5" />
                Live Demo
              </a>
            )}
          </div>

          {/* Project Image */}
          <div className="relative aspect-video rounded-2xl overflow-hidden border border-subtle shadow-2xl">
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
            />
          </div>
        </div>
      </section>

      {/* Content Sections */}
      <section className="py-12 sm:py-16 border-t border-subtle">
        <div className="section-shell max-w-4xl">
          <div className="grid gap-12 lg:gap-16">
            {/* Features */}
            {project.features && project.features.length > 0 && (
              <div>
                <h2 className="text-heading-lg font-medium text-foreground mb-6">
                  Key Features
                </h2>
                <ul className="space-y-3">
                  {project.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                      <span className="text-body-md text-muted">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Challenges */}
            {project.challenges && project.challenges.length > 0 && (
              <div>
                <h2 className="text-heading-lg font-medium text-foreground mb-6">
                  Technical Challenges
                </h2>
                <ul className="space-y-3">
                  {project.challenges.map((challenge, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                      <span className="text-body-md text-muted">{challenge}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Outcomes */}
            {project.outcomes && project.outcomes.length > 0 && (
              <div>
                <h2 className="text-heading-lg font-medium text-foreground mb-6">
                  Outcomes & Learnings
                </h2>
                <ul className="space-y-3">
                  {project.outcomes.map((outcome, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                      <span className="text-body-md text-muted">{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Other Projects */}
      <section className="py-12 sm:py-16 border-t border-subtle bg-surface-secondary/30">
        <div className="section-shell">
          <h2 className="text-heading-lg font-medium text-foreground mb-8">
            More Projects
          </h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {projects
              .filter((p) => p.slug !== slug)
              .slice(0, 2)
              .map((otherProject) => (
                <Link
                  key={otherProject.slug}
                  href={`/projects/${otherProject.slug}`}
                  className="group card p-6 hover-lift"
                >
                  <div className="relative aspect-video rounded-lg overflow-hidden mb-4">
                    <Image
                      src={otherProject.image}
                      alt={otherProject.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                  <h3 className="text-heading-md font-medium text-foreground mb-2 group-hover:text-accent transition-colors">
                    {otherProject.title}
                  </h3>
                  <p className="text-body-sm text-muted line-clamp-2">
                    {otherProject.description}
                  </p>
                </Link>
              ))}
          </div>
        </div>
      </section>
    </main>
  );
}
