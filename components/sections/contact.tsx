"use client";

import { PaperAirplaneIcon } from "@heroicons/react/24/solid";
import { useState, useTransition } from "react";
import { SectionHeading } from "@/components/ui/motion";
import { EnvelopeIcon } from "@heroicons/react/24/outline";
import { profile } from "@/lib/profile";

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
    <section id="contact" className="py-24 sm:py-32 bg-surface/30">
      <div className="section-shell max-w-4xl">
        <SectionHeading 
          eyebrow="Contact" 
          title="Say hello." 
          description="Whether you have a question, a project idea, or just want to say hi, I'll try my best to get back to you." 
        />
        
        <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_1.5fr] items-start">
          <div className="flex flex-col gap-8">
            <div>
              <h3 className="text-lg font-medium text-foreground mb-4">Connect</h3>
              <div className="flex flex-col gap-4">
                <a href={profile.github} target="_blank" rel="noreferrer" className="text-muted hover:text-accent transition-colors">GitHub</a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className="text-muted hover:text-accent transition-colors">LinkedIn</a>
                <a href={profile.resume} className="text-muted hover:text-accent transition-colors">Resume</a>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-medium text-foreground mb-4">Direct Email</h3>
              <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 text-muted hover:text-accent transition-colors">
                <EnvelopeIcon className="h-5 w-5" />
                {profile.email}
              </a>
            </div>
          </div>

          <form action={submit} className="flex flex-col gap-6 p-8 rounded-3xl bg-surface border border-muted/10 shadow-soft">
            <input type="text" name="website" className="hidden" tabIndex={-1} autoComplete="off" />
            
            <div className="grid gap-6 md:grid-cols-2">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-foreground">Name</label>
                <input
                  name="name"
                  required
                  minLength={2}
                  className="px-4 py-3 rounded-xl bg-background border border-muted/20 text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
                  placeholder="John Doe"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-foreground">Email</label>
                <input
                  name="email"
                  type="email"
                  required
                  className="px-4 py-3 rounded-xl bg-background border border-muted/20 text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
                  placeholder="john@example.com"
                />
              </div>
            </div>
            
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-foreground">Subject</label>
              <input
                name="company"
                className="px-4 py-3 rounded-xl bg-background border border-muted/20 text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
                placeholder="What is this regarding?"
              />
            </div>
            
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-foreground">Message</label>
              <textarea
                style={{ resize: "none" }}
                rows={5}
                name="message"
                required
                minLength={10}
                className="px-4 py-3 rounded-xl bg-background border border-muted/20 text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
                placeholder="Write your message here..."
              />
            </div>
            
            <button 
              className="mt-2 inline-flex items-center justify-center gap-2 px-8 py-3 rounded-xl bg-foreground text-background font-medium hover:bg-foreground/90 transition-colors disabled:opacity-70" 
              disabled={pending} 
              type="submit"
            >
              {pending ? "Sending..." : "Send Message"}
              <PaperAirplaneIcon className="h-4 w-4" />
            </button>
            
            {message && (
              <p className={`text-sm text-center ${status === "success" ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"}`} role="status" aria-live="polite">
                {message}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
