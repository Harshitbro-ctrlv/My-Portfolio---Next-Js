import type { ReactNode } from "react";
import { Preloader } from "@/components/ui/preloader";
import { Hero } from "@/components/sections/hero";
import { HomeIntro } from "@/components/home/home-intro";
import { HomeWork } from "@/components/home/home-work";
import { HomeSkills } from "@/components/home/home-skills";
import { HomeExperience } from "@/components/home/home-experience";
import { HomeLeetcode } from "@/components/home/home-leetcode";
import { HomeCertificates } from "@/components/home/home-certificates";
import { HomeCta } from "@/components/home/home-cta";
import { Footer } from "@/components/footer";

const PARTS: Record<string, ReactNode> = {
  preloader: <Preloader />,
  hero: <Hero />,
  intro: <HomeIntro />,
  work: <HomeWork />,
  skills: <HomeSkills />,
  experience: <HomeExperience />,
  leetcode: <HomeLeetcode />,
  certificates: <HomeCertificates />,
  cta: <HomeCta />,
  footer: <Footer />,
};

export default async function DebugPage({
  searchParams,
}: {
  searchParams: Promise<{ part?: string }>;
}) {
  const { part } = await searchParams;
  if (part === "all") {
    return (
      <>
        <Preloader />
        <Hero />
        <HomeIntro />
        <HomeWork />
        <HomeSkills />
        <HomeExperience />
        <HomeLeetcode />
        <HomeCertificates />
        <HomeCta />
      </>
    );
  }
  return <>{part ? PARTS[part] : null}</>;
}
