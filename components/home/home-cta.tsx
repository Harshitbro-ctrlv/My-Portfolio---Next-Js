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
            </>,
          ]}
        />

        <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-5 sm:mt-16">
          <Reveal>
            <Link href="/contact" data-cursor-label="Write" className="btn-primary">
              Start a conversation
              <span aria-hidden>→</span>
            </Link>
          </Reveal>
          <Reveal delay={0.05}>
            <a
              href={`mailto:${profile.email}`}
              data-cursor-label="Write"
              className="meta link-swipe text-fg"
            >
              {profile.email}
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
