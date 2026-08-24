import type { Metadata } from "next";
import { Experience } from "@/components/sections/experience";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Work and education for Harshit Mishra — web development intern at Kodbud, BCA at National PG College Lucknow, and Edunet Foundation programmes.",
  alternates: { canonical: "/experience" },
  openGraph: {
    title: "Experience | Harshit Mishra",
    description: "Work and education, 2023 onward.",
    url: "/experience",
  },
};

export default function ExperiencePage() {
  return <Experience />;
}
