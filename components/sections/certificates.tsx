"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { certificationItems } from "@/lib/site-content";
import type { Certification } from "@/types/profile";
import { Reveal, SectionHeader } from "@/components/ui/motion";
import { ArrowUpRight } from "@/components/ui/arrow-up-right";

/**
 * The `/certificates` page.
 *
 * The grid is built to show real certificate scans: drop a file into
 * `public/certificates/`, set `image` + `imageAlt` on the entry, and the card
 * renders it with a click-to-enlarge lightbox. Where no genuine scan exists the
 * card shows a typeset monogram and says the image is unavailable — no stock
 * photography stands in for a credential.
 */
export function Certificates() {
  const withImages = certificationItems.filter((cert) => cert.image);
  const [active, setActive] = useState<Certification | null>(null);

  return (
    <section id="certificates" className="section relative">
      <div className="shell">
        <SectionHeader index="06" label="Certificates" meta="Verified where possible" />

        <Reveal className="mt-10 sm:mt-14">
          <h1 className="display max-w-[24ch] text-[clamp(2.1rem,6.4vw,4.5rem)] text-fg">
            Courses finished, with the <span className="display-italic text-accent">subject</span> named.
          </h1>
        </Reveal>

        <Reveal delay={0.05} className="mt-6">
          <p className="prose-lead max-w-[58ch]">
            {withImages.length === 0
              ? "Certificate scans aren't on hand for these yet, so each card carries the issuer, date and subject instead of a stand-in image. The layout shows the real certificate the moment one is added."
              : "Cards with a scan open full size on click."}
          </p>
        </Reveal>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 md:mt-16 lg:grid-cols-3">
          {certificationItems.map((cert, index) => (
            <li key={cert.title} className="flex">
              <Reveal delay={Math.min(index * 0.04, 0.2)} className="flex w-full">
                <CertificateCard
                  cert={cert}
                  onView={() => {
                    if (cert.image) setActive(cert);
                  }}
                />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      <Lightbox cert={active} onClose={() => setActive(null)} />
    </section>
  );
}

function CertificateCard({ cert, onView }: { cert: Certification; onView: () => void }) {
  return (
    <article className="glass-card group flex w-full flex-col overflow-hidden rounded-2xl border border-glass-border">
      {cert.image ? (
        <button
          type="button"
          onClick={onView}
          data-cursor-label="View"
          aria-label={`View the ${cert.title} certificate full size`}
          className="plate relative aspect-[4/3] w-full border-b border-glass-border-subtle"
        >
          <Image
            src={cert.image}
            alt={cert.imageAlt ?? `${cert.title} certificate issued by ${cert.issuer}`}
            fill
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
            className="plate-img"
          />
          <span aria-hidden className="plate-tint" />
        </button>
      ) : (
        /* No genuine scan for this credential — a typeset monogram stands in,
           labelled as such, rather than unrelated stock artwork. */
        <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden border-b border-glass-border-subtle bg-fg/[0.02]">
          <span aria-hidden className="display text-[clamp(2.5rem,6vw,4rem)] leading-none text-faint/60">
            {initials(cert.issuer)}
          </span>
          <p className="meta-sm absolute bottom-3 left-4 text-faint">Image unavailable</p>
        </div>
      )}

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-baseline justify-between gap-3">
          <p className="meta-sm text-accent">{cert.period}</p>
          {cert.credentialId ? <p className="meta-sm text-faint">ID {cert.credentialId}</p> : null}
        </div>

        <h2 className="display mt-3 text-[1.3rem] leading-tight text-fg group-hover:text-accent transition-colors">
          {cert.title}
        </h2>
        <p className="mt-2 text-sm text-muted">{cert.issuer}</p>

        {cert.skills?.length ? (
          <ul className="mt-4 flex flex-wrap gap-2">
            {cert.skills.map((skill) => (
              <li key={skill} className="glass-badge meta-sm text-faint">
                {skill}
              </li>
            ))}
          </ul>
        ) : null}

        <div className="mt-auto pt-5 border-t border-glass-border-subtle">
          {cert.url ? (
            <a
              href={cert.url}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor-label="Verify"
              className="meta link-swipe inline-flex items-center gap-1 text-fg hover:text-accent"
            >
              Verify credential
              <ArrowUpRight />
            </a>
          ) : (
            <p className="meta-sm text-faint">No public verification link</p>
          )}
        </div>
      </div>
    </article>
  );
}

/** Full-size view of a certificate scan. Only ever opens for a real image. */
function Lightbox({ cert, onClose }: { cert: Certification | null; onClose: () => void }) {
  const reduced = useReducedMotion();
  const open = Boolean(cert?.image);

  const close = useCallback(() => onClose(), [onClose]);

  useEffect(() => {
    if (!open) return;

    // The lock goes on the documentElement, matching `useScrollLock` — `html`
    // is what carries `overflow-x: clip` in this layout.
    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.documentElement.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  return (
    <AnimatePresence>
      {open && cert?.image ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${cert.title} certificate`}
          className="fixed inset-0 z-modal flex items-center justify-center bg-black/85 p-4 sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0 : 0.22 }}
          onClick={close}
        >
          <figure className="relative max-h-full w-full max-w-4xl" onClick={(event) => event.stopPropagation()}>
            <div className="relative aspect-[4/3] w-full">
              <Image
                src={cert.image}
                alt={cert.imageAlt ?? `${cert.title} certificate issued by ${cert.issuer}`}
                fill
                sizes="(min-width: 896px) 896px, 100vw"
                className="object-contain"
              />
            </div>
            <figcaption className="mt-3 flex items-baseline justify-between gap-4 text-[#f5f3ee]">
              <span className="meta">
                {cert.title} — {cert.issuer}
              </span>
              <button
                type="button"
                onClick={close}
                className="meta-sm shrink-0 text-[#f5f3ee]/70 transition-colors hover:text-[#f5f3ee]"
              >
                Close ✕
              </button>
            </figcaption>
          </figure>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

/** First letters of the issuer, capped at two, for the placeholder monogram. */
function initials(issuer: string): string {
  return issuer
    .replace(/[—-].*$/, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? "")
    .join("");
}
