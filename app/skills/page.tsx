import type { Metadata } from "next";
import { Toolkit } from "@/components/sections/toolkit";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "The stack Harshit Mishra builds with — React, Next.js, Node, Express, MongoDB and TypeScript — plus the supporting tools for interface, server, data and workflow.",
  alternates: { canonical: "/skills" },
  openGraph: {
    title: "Skills | Harshit Mishra",
    description: "Six things I build with, and what for — plus the full supporting toolkit.",
    url: "/skills",
  },
};

export default function SkillsPage() {
  return <Toolkit />;
}
