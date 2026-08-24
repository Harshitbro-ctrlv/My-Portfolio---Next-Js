import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { profile, projects } from "@/lib/profile";
import { absoluteUrl } from "@/lib/utils";
import { ThemeProvider } from "@/components/theme-provider";
import { SiteShell } from "@/components/site-shell";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const geistSans = Geist({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });
const displaySerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

// Runs before first paint so the stored theme is applied without a flash.
const themeScript = `(function(){try{var s=localStorage.getItem("theme");var d=s?s==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;var r=document.documentElement;r.classList.toggle("dark",d);r.style.colorScheme=d?"dark":"light";r.setAttribute("data-theme",d?"dark":"light");}catch(e){}})();`;

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL ?? "http://localhost:3000"),
  title: {
    default: `${profile.name} | ${profile.role}`,
    template: `%s | ${profile.name}`
  },
  description: profile.headline,
  keywords: ["Harshit Mishra", "Full Stack Developer", "React", "Next.js", "TypeScript", "Portfolio"],
  authors: [{ name: profile.name }],
  openGraph: {
    title: `${profile.name} | ${profile.role}`,
    description: profile.headline,
    url: absoluteUrl(),
    siteName: `${profile.name} Portfolio`,
    images: [{ url: "/og.svg", width: 1200, height: 630, alt: `${profile.name} portfolio preview` }],
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} | ${profile.role}`,
    description: profile.headline,
    images: ["/og.svg"]
  },
  robots: {
    index: true,
    follow: true
  }
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F2F0EA" },
    { media: "(prefers-color-scheme: dark)", color: "#0A0A0B" }
  ],
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    description: profile.headline,
    url: absoluteUrl(),
    email: profile.email,
    image: absoluteUrl(profile.avatar),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lucknow",
      addressRegion: "Uttar Pradesh",
      addressCountry: "IN"
    },
    alumniOf: {
      "@type": "EducationalOrganization",
      name: "National PG College, Lucknow"
    },
    knowsAbout: [
      "MongoDB",
      "Express.js",
      "React",
      "Node.js",
      "TypeScript",
      "JavaScript",
      "Full Stack Development",
      "Web Development"
    ],
    sameAs: [
      profile.linkedin,
      profile.github,
      profile.leetcode
    ],
    hasOccupation: {
      "@type": "Occupation",
      name: "MERN Stack Developer",
      occupationLocation: {
        "@type": "City",
        name: "Lucknow"
      }
    },
    workExample: projects.map(project => ({
      "@type": "CreativeWork",
      name: project.title,
      description: project.description,
      image: project.image,
      url: project.github,
      keywords: project.technologies.join(", ")
    }))
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${displaySerif.variable} font-sans antialiased`}
      >
        <ThemeProvider>
          {/* The shell holds the persistent chrome; `app/template.tsx` inside
              it crossfades the page body on each navigation. */}
          <SiteShell>{children}</SiteShell>
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
