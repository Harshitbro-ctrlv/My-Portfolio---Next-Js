"use client";

import { useState, useTransition } from "react";
import { profile } from "@/lib/profile";
import { contactLinks } from "@/lib/site-content";
import { LineReveal, Magnetic, Reveal, SectionHeader } from "@/components/ui/motion";

type Status = "idle" | "success" | "error";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [pending, startTransition] = useTransition();

  function submit(formData: FormData) {
    setStatus("idle");
    setMessage("");
    startTransition(async () => {
      try {
        const response = await fetch("/api/contact", {
          method: "POST",
          body: JSON.stringify(Object.fromEntries(formData)),
          headers: { "Content-Type": "application/json" },
        });
        const payload = (await response.json()) as { message?: string };
        setStatus(response.ok ? "success" : "error");
        setMessage(payload.message ?? (response.ok ? "Message sent." : "Something went wrong."));
      } catch {
        setStatus("error");
        setMessage(`Connection failed. Please email ${profile.email} directly.`);
      }
    });
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section id="contact" className="section relative pb-24 md:pb-32">
      <div className="shell">
        <SectionHeader index="06" label="Contact" meta="IST — UTC+5:30" />

        <LineReveal
          as="h2"
          className="display mt-10 text-[clamp(2.1rem,9.5vw,7.5rem)] text-fg sm:mt-14"
          lines={[
            <>Let&rsquo;s build</>,
            <>something that</>,
            <>
              actually <span className="display-italic text-accent">works</span>.
            </>,
          ]}
        />

        <div className="mt-16 grid gap-x-10 gap-y-16 md:mt-24 md:grid-cols-12">
          {/* Email is the primary action — everything else is secondary to it. */}
          <div className="md:col-span-6">
            <Reveal>
              <p className="meta text-faint">Write to me</p>
              <div className="mt-4 flex flex-wrap items-baseline gap-x-5 gap-y-2">
                <Magnetic strength={0.12}>
                  <a
                    href={`mailto:${profile.email}`}
                    data-cursor-label="Write"
                    className="link-swipe display text-[clamp(1.35rem,4.4vw,2.6rem)] text-fg"
                  >
                    {profile.email}
                  </a>
                </Magnetic>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="meta-sm text-faint transition-colors hover:text-accent"
                  aria-live="polite"
                >
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>
            </Reveal>

            <Reveal delay={0.06} className="mt-12">
              <p className="meta text-faint">Elsewhere</p>
              <ul className="mt-4 border-t border-line">
                {contactLinks.map((link) => (
                  <li key={link.label} className="border-b border-line-soft">
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor-label={link.action}
                      className="group flex items-baseline gap-4 py-4"
                    >
                      <span className="meta text-fg">{link.label}</span>
                      <span className="meta-sm text-faint transition-colors group-hover:text-accent">
                        {link.action}
                      </span>
                      <span
                        aria-hidden
                        className="ml-auto text-faint transition-transform duration-300 group-hover:translate-x-1.5 group-hover:text-accent"
                      >
                        →
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* Form: available, but deliberately quieter than the address above. */}
          <Reveal delay={0.1} className="md:col-span-5 md:col-start-8">
            <p className="meta text-faint">Or leave a message</p>
            <form action={submit} className="mt-5 border-t border-line pt-2">
              <input
                type="text"
                name="website"
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden
              />

              <div className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="field-label">
                    Name
                  </label>
                  <input id="name" name="name" required minLength={2} className="field" />
                </div>
                <div>
                  <label htmlFor="email" className="field-label">
                    Email
                  </label>
                  <input id="email" name="email" type="email" required className="field" />
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="subject" className="field-label">
                  Subject
                </label>
                <input id="subject" name="company" className="field" />
              </div>

              <div className="mt-4">
                <label htmlFor="message" className="field-label">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  minLength={10}
                  className="field resize-none"
                />
              </div>

              <button type="submit" disabled={pending} className="btn-secondary mt-6">
                {pending ? "Sending…" : "Send message"}
                <span aria-hidden>→</span>
              </button>

              {message ? (
                <p
                  role="status"
                  aria-live="polite"
                  className={
                    status === "success"
                      ? "meta-sm mt-4 text-accent"
                      : "meta-sm mt-4 text-red-600 dark:text-red-400"
                  }
                >
                  {message}
                </p>
              ) : null}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
