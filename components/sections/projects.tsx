import Image from "next/image";
import { ArrowTopRightOnSquareIcon, CodeBracketIcon } from "@heroicons/react/24/outline";
import { projects } from "@/lib/profile";
import { SectionHeading } from "@/components/ui/motion";

export function Projects() {
  return (
    <section id="projects" className="py-24 sm:py-32">
      <div className="section-shell">
        <SectionHeading eyebrow="Selected Work" title="Things I've built." description="A showcase of recent projects focusing on performance and user experience." />
        
        <div className="mt-20 flex flex-col gap-32">
          {projects.map((project, index) => {
            const isEven = index % 2 === 0;
            return (
              <article key={project.title} className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
                <div className={`relative aspect-[16/10] overflow-hidden rounded-3xl bg-muted/10 border border-muted/10 shadow-soft-dark ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                  <Image 
                    src={project.image} 
                    alt={`${project.title} preview`} 
                    fill 
                    className="object-cover transition-transform duration-700 hover:scale-[1.03]" 
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 ring-1 ring-inset ring-foreground/10 rounded-3xl pointer-events-none"></div>
                </div>
                
                <div className={`flex flex-col ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                  <h3 className="text-3xl font-semibold text-foreground mb-4">{project.title}</h3>
                  <p className="text-muted leading-relaxed mb-8">
                    {project.description}
                  </p>
                  
                  <div className="space-y-4 mb-8">
                    <div className="grid grid-cols-[100px_1fr] gap-2">
                      <span className="text-sm font-medium text-foreground">Tech Stack</span>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map(tech => (
                          <span key={tech} className="text-sm text-muted">{tech}</span>
                        ))}
                      </div>
                    </div>
                    {/* Placeholder for Challenges/Outcome since it's not currently in the data structure, but requested in design */}
                    <div className="grid grid-cols-[100px_1fr] gap-2">
                      <span className="text-sm font-medium text-foreground">Outcome</span>
                      <span className="text-sm text-muted">Successfully built and deployed as a responsive full-stack application.</span>
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-surface border border-muted/20 text-sm font-medium text-foreground hover:bg-muted/10 transition-colors">
                        <CodeBracketIcon className="h-4 w-4" /> View Source
                      </a>
                    )}
                    {project.demo && project.demo !== "#" && (
                      <a href={project.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-foreground text-background text-sm font-medium hover:bg-foreground/90 transition-colors">
                        <ArrowTopRightOnSquareIcon className="h-4 w-4" /> Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
