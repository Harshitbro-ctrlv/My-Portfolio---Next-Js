import { Hero } from "@/components/sections/hero";
import { HomeIntro } from "@/components/home/home-intro";
import { HomeWork } from "@/components/home/home-work";
import { HomeSkills } from "@/components/home/home-skills";
import { HomeExperience } from "@/components/home/home-experience";
import { HomeLeetcode } from "@/components/home/home-leetcode";
import { HomeCertificates } from "@/components/home/home-certificates";
import { HomeCta } from "@/components/home/home-cta";

export default function Home() {
  return (
    <>
      <Hero />
      <HomeWork />
      <HomeIntro />
      <HomeSkills />
      <HomeExperience />
      <HomeLeetcode />
      <HomeCertificates />
      <HomeCta />
    </>
  );
}
