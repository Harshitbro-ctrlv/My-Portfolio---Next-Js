# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Recruiters, hiring managers, and potential employers evaluating Harshit Mishra's skills and fit. The portfolio is visited during a hiring pipeline — the visitor is scanning, comparing, and deciding whether to reach out.

## Product Purpose

A developer portfolio that proves engineering ability through the site itself rather than listing it. The 270-frame scroll-driven hero, the editorial layout, and the case-study depth are the evidence — built, not templated. Success means the visitor leaves understanding what Harshit can build and how he thinks, and has a clear path to contact him.

## Positioning

The engineering craft is the proof. A hand-built, scroll-accurate canvas sequence, an editorial layout with designed light and dark modes, and deep case studies that show system design decisions — not a template fork or a list of technologies.

## Operating Context

Single-page home with preview sections linking to dedicated routes: About, Projects (index + per-project case studies), Skills, Experience, LeetCode (live stats from the LeetCode API), Certificates, and Contact (validated form with email delivery via Nodemailer). A command palette (Ctrl/⌘+K) provides quick navigation. Deployed on Vercel at harshit-mishra-delta.vercel.app.

## Capabilities and Constraints

- 270-frame JPEG sequence rendered on a single `<canvas>`, scrubbed by scroll offset with no `<video>` element
- Concurrency-limited image queue with prefetch radius; requestAnimationFrame smoothing loop
- Device-pixel-ratio capping and lighter decode path on mobile; `prefers-reduced-motion` collapses to a static frame
- Custom cursor on desktop (motion-enabled only)
- Light and dark themes with system preference detection; inline script prevents flash
- Lenis smooth scroll, Framer Motion reveal animations
- Film grain overlay and four-column grid guides (desktop)
- Contact form validated with Zod, delivered via Nodemailer through an API route
- LeetCode stats fetched live from `/api/leetcode`; server-rendered fallback snapshot in `lib/profile.ts`
- SEO metadata, JSON-LD Person schema, sitemap, robots
- Vercel Analytics and Speed Insights
- All portfolio data centralized in `lib/profile.ts` and `lib/site-content.ts` — customizable by editing those files
- Hero frames live in `public/hero_Images/` (270 JPGs); frame count read from `lib/hero-frames.ts`

**Undecided:** No analytics goals or conversion targets defined beyond "visitor contacts me."

## Brand Commitments

- The illustrated hero scroll sequence is established and must be preserved.
- Everything else — accent color, typography, layout patterns — is flexible for future work.

## Evidence on Hand

- Three featured projects with full case-study panels: this portfolio, Pulse (music app), and Vega (code explainer).
- Six additional repositories linked as secondary projects.
- Four certifications (no credential scans available — the certificates page states this).
- LeetCode profile with live stats (26 problems solved at time of writing).
- Profile photo at `public/profile.jpeg`; resume at `public/resume.pdf`.
- Project screenshots at `public/projects_Images/`.
- No testimonials, press, or external endorsements on hand. Future work must not fabricate these.

## Product Principles

1. **The site is the proof.** Engineering quality, interaction design, and attention to detail in the portfolio itself are the primary evidence of ability.
2. **Substance over decoration.** Every visual choice serves comprehension or demonstrates a real skill; nothing is ornamental filler.
3. **Respect the visitor's time.** Recruiters scan fast — hierarchy, navigation, and information density should reward both a 30-second skim and a deep read.
4. **Accessibility is structural.** Reduced-motion support, keyboard navigation, semantic HTML, focus indicators, and screen-reader labels are not optional polish.
5. **Data stays honest.** Stats, claims, and credentials reflect reality; gaps are stated, not filled with placeholders.

## Accessibility & Inclusion

`prefers-reduced-motion` collapses the hero to a static frame and suppresses all animation. Focus-visible outlines on all interactive elements. Semantic HTML throughout. Custom cursor hides on touch and low-end devices. No specific WCAG target established beyond these implemented behaviors.
