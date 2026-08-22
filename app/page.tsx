import { SiteShell } from "@/components/site-shell";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Toolkit } from "@/components/sections/toolkit";
import { Work } from "@/components/sections/work";
import { Path } from "@/components/sections/path";
import { Lab } from "@/components/sections/lab";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <SiteShell>
      <Hero />
      <About />
      <Toolkit />
      <Work />
      <Path />
      <Lab />
      <Contact />
      <Footer />
    </SiteShell>
  );
}
