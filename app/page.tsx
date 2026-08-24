import { Preloader } from "@/components/ui/preloader";
import { Hero } from "@/components/sections/hero";
import { HomeIntro } from "@/components/home/home-intro";
import { HomeWork } from "@/components/home/home-work";
import { HomeSkills } from "@/components/home/home-skills";
import { HomeExperience } from "@/components/home/home-experience";
import { HomeLeetcode } from "@/components/home/home-leetcode";
import { HomeCertificates } from "@/components/home/home-certificates";
import { HomeCta } from "@/components/home/home-cta";

/**
 * The home route.
 *
 * The hero — a 270-frame sequence scrubbed by scroll position — stays exactly as
 * it was; everything below it is a preview that links through to the page owning
 * the full collection. The header, footer, cursor, command palette and Lenis all
 * live in `SiteShell` (mounted in `app/layout.tsx`), so they survive navigation.
 *
 * `Preloader` is deliberately home-only: it waits on hero frame decode events,
 * and on a route with no hero it would just sit out its own timeout.
 */
export default function Home() {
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
