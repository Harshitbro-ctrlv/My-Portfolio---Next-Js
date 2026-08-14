"use client";

import { PaperAirplaneIcon } from "@heroicons/react/24/solid";
import { useState, useTransition } from "react";
import { EnvelopeIcon } from "@heroicons/react/24/outline";
import { profile } from "@/lib/profile";
import { Reveal } from "@/components/ui/motion";

type Status = "idle" | "success" | "error";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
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

  return (
    <section id="contact" className="py-20 sm:py-28 bg-surface-secondary/30">
      <div className="section-shell max-w-4xl">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-accent mb-4">
            Contact
          </p>
          <h2 className="text-display-sm font-light tracking-tight text-foreground sm:text-display-md text-balance">
            Have a project in mind?
          </h2>
          <p className="mt-4 text-body-lg text-muted max-w-xl">
            I&apos;m always open to discussing new opportunities, interesting problems, or just saying hello.
          </p>
        </Reveal>

        <Reveal delay={0.06}>
          <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.5fr] items-start">
            {/* Contact Info */}
            <div className="space-y-10">
              {/* Primary CTA - Email */}
              <div className="bg-surface border border-subtle rounded-xl p-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted mb-2">Primary</p>
                <a 
                  href={`mailto:${profile.email}`}
                  className="group inline-flex items-center gap-3 text-foreground hover:text-accent transition-colors"
                >
                  <span className="p-2.5 rounded-lg bg-subtle text-accent group-hover:bg-accent/10 transition-colors">
                    <EnvelopeIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-body-sm text-muted">Email me directly</p>
                    <p className="font-mono text-base font-medium text-foreground group-hover:text-accent transition-colors">
                      {profile.email}
                    </p>
                  </div>
                </a>
              </div>

              {/* Secondary Links */}
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted mb-3">Profiles</p>
                <div className="flex flex-col gap-2">
                  <a 
                    href={profile.github} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="group flex items-center gap-3 px-4 py-3 rounded-lg bg-surface border border-subtle hover:border-accent hover:bg-accent/5 transition-colors"
                  >
                    <span className="p-2 rounded-lg bg-subtle text-muted group-hover:text-accent transition-colors">
                      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                      </svg>
                    </span>
                    <div>
                      <p className="text-body-sm text-muted">GitHub</p>
                      <p className="font-mono text-sm font-medium text-foreground group-hover:text-accent transition-colors">Harshitbro-ctrlv</p>
                    </div>
                  </a>
                  <a 
                    href={profile.linkedin} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="group flex items-center gap-3 px-4 py-3 rounded-lg bg-surface border border-subtle hover:border-accent hover:bg-accent/5 transition-colors"
                  >
                    <span className="p-2 rounded-lg bg-subtle text-muted group-hover:text-accent transition-colors">
                      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                      </svg>
                    </span>
                    <div>
                      <p className="text-body-sm text-muted">LinkedIn</p>
                      <p className="font-mono text-sm font-medium text-foreground group-hover:text-accent transition-colors">harshit-mishra</p>
                    </div>
                  </a>
                  <a 
                    href={profile.resume} 
                    className="group flex items-center gap-3 px-4 py-3 rounded-lg bg-surface border border-subtle hover:border-accent hover:bg-accent/5 transition-colors"
                  >
                    <span className="p-2 rounded-lg bg-subtle text-muted group-hover:text-accent transition-colors">
                      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </span>
                    <div>
                      <p className="text-body-sm text-muted">Resume</p>
                      <p className="font-mono text-sm font-medium text-foreground group-hover:text-accent transition-colors">PDF</p>
                    </div>
                  </a>
                </div>
              </div>
            </div>

            {/* Form */}
            <form action={submit} className="bg-surface border border-subtle rounded-xl p-4 sm:p-6 md:p-8">
              <input type="text" name="website" className="hidden" tabIndex={-1} autoComplete="off" />
              
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="name" className="label">Name</label>
                  <input
                    id="name"
                    name="name"
                    required
                    minLength={2}
                    className="input"
                    placeholder="Your name"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="email" className="label">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    className="input"
                    placeholder="your@email.com"
                  />
                </div>
              </div>
              
              <div className="flex flex-col gap-1.5">
                <label htmlFor="subject" className="label">Subject</label>
                <input
                  id="subject"
                  name="company"
                  className="input"
                  placeholder="What is this regarding?"
                />
              </div>
              
              <div className="flex flex-col gap-1.5">
                <label htmlFor="message" className="label">Message</label>
                <textarea
                  id="message"
                  style={{ resize: "none" }}
                  rows={5}
                  name="message"
                  required
                  minLength={10}
                  className="input"
                  placeholder="Tell me about your project, idea, or question..."
                />
              </div>
              
              <button 
                className="mt-2 btn btn-primary w-full sm:w-auto gap-2 justify-center"
                disabled={pending} 
                type="submit"
              >
                {pending ? "Sending..." : "Send Message"}
                <PaperAirplaneIcon className="h-4 w-4" />
              </button>
              
              {message && (
                <p 
                  className={`mt-4 text-sm text-center ${
                    status === "success" 
                      ? "text-green-600 dark:text-green-400" 
                      : "text-red-600 dark:text-red-400"
                  }`} 
                  role="status" 
                  aria-live="polite"
                >
                  {message}
                </p>
              )}
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}