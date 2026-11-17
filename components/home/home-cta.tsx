import Link from "next/link";
import { profile } from "@/lib/profile";
import { LineReveal, Reveal } from "@/components/ui/motion";

/**
 * Home — the closing call to action. A short, direct push to the contact page
 * rather than the full form, which lives on `/contact`.
 */
export function HomeCta() {
  return (
    <section className="section relative pb-24 md:pb-32">
      <div className="shell">
        <div className="flex items-baseline justify-between gap-4 border-t border-line pt-4">
          <p className="meta text-fg">
            <span className="text-accent">07</span>
            <span className="px-2 text-faint">/</span>
            Contact
          </p>
          <p className="meta-sm text-faint">Open to work &amp; collaboration</p>
        </div>

        <LineReveal
          as="h2"
          className="display mt-10 text-[clamp(2.1rem,9.5vw,7.5rem)] text-fg sm:mt-14"
          lines={[
            <>Let&rsquo;s build</>,
            <>
              something that <span className="display-italic text-accent">works</span>.
            </>
          ]}
        />

        <div className="glass-panel mt-12 rounded-3xl p-8 sm:p-12 md:p-16 border border-glass-border">
          <p className="meta text-accent">Next Step</p>
          <h3 className="display mt-4 text-[clamp(1.75rem,5vw,3.5rem)] text-fg">
            Have an engineering challenge or project in mind?
          </h3>
          <p className="mt-4 max-w-2xl text-body-md text-muted">
            Whether you&apos;re looking for a full-stack engineer, building an ambitious product, or exploring AI
            workflow integration, my inbox is open.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Reveal>
              <Link href="/contact" data-cursor-label="Write" className="btn-glass">
                Start a conversation
                <span aria-hidden className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </Reveal>
            <Reveal delay={0.05}>
              <a
                href={`mailto:${profile.email}`}
                data-cursor-label="Write"
                className="meta link-swipe text-fg hover:text-accent"
              >
                {profile.email}
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
