import type { Metadata } from "next";
import { LeetCode } from "@/components/sections/leetcode";

export const metadata: Metadata = {
  title: "LeetCode",
  description:
    "Harshit Mishra's problem-solving practice — solved counts, Easy/Medium/Hard split, streak and focus areas, live from LeetCode with a last-known fallback.",
  alternates: { canonical: "/leetcode" },
  openGraph: {
    title: "LeetCode | Harshit Mishra",
    description: "Problem solving as a practice — C++ and Python, worked through problem by problem.",
    url: "/leetcode",
  },
};

export default function LeetCodePage() {
  return <LeetCode />;
}
