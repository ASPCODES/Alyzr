import { SiteHeader } from "@/components/layout/site-header";
import { BeforeAfter } from "@/components/sections/before-after";
import { GrowthTeam } from "@/components/sections/growth-team";
import { Hero } from "@/components/sections/hero/hero";
import { Marquee } from "@/components/sections/marquee";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <Hero />
        <Marquee />
        <BeforeAfter />
        <GrowthTeam />
      </main>
    </>
  );
}
