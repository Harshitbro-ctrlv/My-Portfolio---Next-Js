import type { Metadata } from "next";
import { About } from "@/components/sections/about";

export const metadata: Metadata = {
  title: "About",
  description:
    "Harshit Mishra — BCA student at National PG College, Lucknow, building full-stack MERN applications end to end: interface, API and data model.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About | Harshit Mishra",
    description:
      "BCA student in Lucknow working through the MERN stack by building real applications — authentication flows, API shape and data modelling.",
    url: "/about",
  },
};

export default function AboutPage() {
  return <About />;
}
