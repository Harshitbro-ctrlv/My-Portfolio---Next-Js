import { profile } from "@/lib/profile";
import Image from "next/image";

export function About() {
  return (
    <section id="about" className="py-24 sm:py-32">
      <div className="section-shell">
        <div className="max-w-3xl">
          <h2 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl mb-6">
            A quiet space to craft software.
          </h2>
          <p className="text-xl leading-relaxed text-muted mb-8">
            {profile.about}
          </p>
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-8 items-center">
          <div className="space-y-8 order-2 md:order-1">
            <div>
              <h3 className="text-lg font-medium text-foreground mb-3">Philosophy</h3>
              <p className="text-muted leading-relaxed">
                I believe the best products are built in the quiet hours. The time when distractions fade away, leaving only you, your text editor, and the problem to solve. I focus on building tools that feel fast, look beautiful, and respect the user&apos;s time.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-medium text-foreground mb-3">Why I build</h3>
              <p className="text-muted leading-relaxed">
                There is something deeply satisfying about turning logic and code into a tangible experience. Whether it&apos;s a complex MERN stack application or a subtle UI interaction, I build software because it&apos;s the closest thing we have to modern magic.
              </p>
            </div>
          </div>
          
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-muted/10 order-1 md:order-2">
            <Image 
              src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80" 
              alt="Night coding setup" 
              fill 
              className="object-cover opacity-80 mix-blend-luminosity hover:mix-blend-normal transition-all duration-700"
            />
            <div className="absolute inset-0 border border-muted/20 rounded-2xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
