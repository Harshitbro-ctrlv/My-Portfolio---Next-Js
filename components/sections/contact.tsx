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
          headers: { "Content-Type": "application/json" }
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
        <SectionHeader index="07" label="Contact" meta="IST — UTC+5:30" />

        <LineReveal
          as="h1"
          className="display mt-10 text-[clamp(2.1rem,9.5vw,7.5rem)] text-fg sm:mt-14"
          lines={[
            <>Let&rsquo;s build</>,
            <>something that</>,
            <>
              actually <span className="display-italic text-accent">works</span>.
            </>
          ]}
        />

        <div className="mt-16 grid gap-x-10 gap-y-16 md:mt-24 md:grid-cols-12">
          {/* Email is the primary action — everything else is secondary to it. */}
          <div className="md:col-span-6">
            <Reveal>
              <div className="glass-card rounded-2xl p-6 sm:p-8">
                <p className="meta text-faint">Direct Contact</p>
                <div className="mt-4 flex flex-wrap items-baseline gap-x-5 gap-y-3">
                  <Magnetic strength={0.12}>
                    <a
                      href={`mailto:${profile.email}`}
                      data-cursor-label="Write"
                      className="link-swipe display text-[clamp(1.35rem,4.4vw,2.5rem)] text-fg"
                    >
                      {profile.email}
                    </a>
                  </Magnetic>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="meta-sm rounded-full border border-glass-border-subtle bg-glass-bg-subtle px-3 py-1 text-faint transition-all hover:border-accent hover:text-accent"
                    aria-live="polite"
                  >
                    {copied ? "Copied ✓" : "Copy email"}
                  </button>
                </div>
                <p className="mt-4 text-sm text-muted">
                  Typically responds within 24 hours. Open to full-time engineering roles, freelance opportunities, and
                  collaborative builds.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.06} className="mt-8">
              <div className="glass-card rounded-2xl p-6 sm:p-8">
                <p className="meta text-faint">Profiles & Links</p>
                <ul className="mt-4 divide-y divide-glass-border-subtle">
                  {contactLinks.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor-label={link.action}
                        className="group flex items-center justify-between py-3.5 transition-colors"
                      >
                        <span className="text-sm font-medium text-fg group-hover:text-accent transition-colors">
                          {link.label}
                        </span>
                        <div className="flex items-center gap-2 text-faint group-hover:text-accent">
                          <span className="meta-sm">{link.action}</span>
                          <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
                            →
                          </span>
                        </div>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          {/* Form: Liquid Glass card */}
          <Reveal delay={0.1} className="md:col-span-6">
            <div className="glass-card rounded-2xl p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-glass-border-subtle pb-4">
                <div>
                  <p className="meta text-faint">Send a Message</p>
                  <p className="mt-1 text-xs text-muted">Validated delivery straight to inbox</p>
                </div>
                <span className="status-dot h-2 w-2 rounded-full bg-accent" aria-hidden />
              </div>

              <form action={submit} className="mt-6 space-y-5">
                {/* Honeypot field for bot protection */}
                <input type="text" name="website" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden />

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="field-label mb-1.5 block">
                      Your Name <span className="text-accent">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      required
                      minLength={2}
                      placeholder="Jane Doe"
                      className="glass-input"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="field-label mb-1.5 block">
                      Email Address <span className="text-accent">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="jane@company.com"
                      className="glass-input"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="field-label mb-1.5 block">
                    Subject
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    placeholder="Project proposal, job opportunity..."
                    className="glass-input"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="field-label mb-1.5 block">
                    Message <span className="text-accent">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    minLength={10}
                    placeholder="Tell me about what you're building..."
                    className="glass-input resize-none"
                  />
                </div>

                <div className="pt-2">
                  <button type="submit" disabled={pending} className="btn-glass w-full justify-center sm:w-auto">
                    {pending ? (
                      <>
                        <span
                          aria-hidden
                          className="inline-block h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent"
                        />
                        <span>Sending message…</span>
                      </>
                    ) : (
                      <>
                        <span>Send message</span>
                        <span aria-hidden className="transition-transform group-hover:translate-x-1">
                          →
                        </span>
                      </>
                    )}
                  </button>
                </div>

                {message ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className={
                      status === "success"
                        ? "mt-4 flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-xs text-emerald-700 backdrop-blur-md dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-300"
                        : "mt-4 flex items-start gap-2.5 rounded-xl border border-red-500/30 bg-red-500/10 p-3.5 text-xs text-red-700 backdrop-blur-md dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-300"
                    }
                  >
                    <span className="shrink-0 font-bold">{status === "success" ? "✓" : "!"}</span>
                    <p className="leading-relaxed">{message}</p>
                  </div>
                ) : null}
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
