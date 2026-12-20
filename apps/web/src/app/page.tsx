import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { LeadsAgent } from "@/components/sections/agents/leads-agent";
import { SocialAgent } from "@/components/sections/agents/social-agent";
import { BeforeAfter } from "@/components/sections/before-after";
import { Faq } from "@/components/sections/faq/faq";
import { FlowMap } from "@/components/sections/flow-map/flow-map";
import { GrowthTeam } from "@/components/sections/growth-team";
import { Hero } from "@/components/sections/hero/hero";
import { TwoAgentLoop } from "@/components/sections/loop/two-agent-loop";
import { Marquee } from "@/components/sections/marquee";
import { Pricing } from "@/components/sections/pricing/pricing";
import { ThreeSteps } from "@/components/sections/start/three-steps";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <Hero />
        <Marquee />
        <BeforeAfter />
        <GrowthTeam />
        <FlowMap />
        <SocialAgent />
        <LeadsAgent />
        <TwoAgentLoop />
        <ThreeSteps />
        <Pricing />
        <Faq />
      </main>
      <SiteFooter />
    </>
  );
}
