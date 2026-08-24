import type { Metadata } from "next";
import { Work } from "@/components/sections/work";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected work by Harshit Mishra — a scroll-driven Next.js portfolio, the Pulse music app on Express and MongoDB, and Vega, a Groq-powered code explainer.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Projects | Harshit Mishra",
    description:
      "Three case studies with the reasoning left in, plus every other repository worth a link.",
    url: "/projects",
  },
};

export default function ProjectsPage() {
  return <Work />;
}
