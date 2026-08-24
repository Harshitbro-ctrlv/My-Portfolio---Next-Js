import Link from "next/link";
import { certificationItems } from "@/lib/site-content";
import { Reveal } from "@/components/ui/motion";
import { PreviewHeader } from "@/components/home/preview-header";

/**
 * Home — certifications as a list of titles and issuers. Cards, subjects and
 * the certificate scans (where one exists) are on `/certificates`; this is a
 * text-only preview on purpose, so the home page never implies an image that
 * isn't there.
 */
export function HomeCertificates() {
  return (
    <section className="section relative">
      <div className="shell">
        <PreviewHeader index="06" label="Certificates" href="/certificates" cta="All certificates" />

        <div className="mt-8 grid gap-x-10 gap-y-10 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <h2 className="display max-w-[16ch] text-[clamp(2.1rem,6.4vw,4.5rem)] text-fg">
              Courses{" "}
              <span className="display-italic text-accent">finished</span>.
            </h2>
            <p className="prose-lead mt-6 max-w-[42ch]">
              {certificationItems.length} certifications, each listed with its issuer
              and date exactly as recorded.
            </p>
            <Link
              href="/certificates"
              data-cursor-label="View"
              className="meta link-swipe mt-8 inline-block text-fg"
            >
              View certificates →
            </Link>
          </Reveal>

          <div className="md:col-span-6 md:col-start-7">
            <ol className="border-t border-line">
              {certificationItems.map((cert, index) => (
                <Reveal key={cert.title} delay={Math.min(index * 0.05, 0.2)}>
                  <li className="group border-b border-line-soft py-4">
                    <Link
                      href="/certificates"
                      data-cursor-label="View"
                      className="flex items-baseline gap-4"
                    >
                      <span className="meta-sm shrink-0 text-faint">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm leading-snug text-fg transition-colors group-hover:text-accent">
                          {cert.title}
                        </span>
                        <span className="meta-sm mt-1.5 block text-faint">{cert.issuer}</span>
                      </span>
                      <span className="meta-sm shrink-0 text-faint">{cert.period}</span>
                    </Link>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
