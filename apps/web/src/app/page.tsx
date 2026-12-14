import { SiteHeader } from "@/components/layout/site-header";
import { ContentAgent } from "@/components/sections/agents/content-agent";
import { LeadsAgent } from "@/components/sections/agents/leads-agent";
import { BeforeAfter } from "@/components/sections/before-after";
import { FlowMap } from "@/components/sections/flow-map/flow-map";
import { GrowthTeam } from "@/components/sections/growth-team";
import { Hero } from "@/components/sections/hero/hero";
import { TwoAgentLoop } from "@/components/sections/loop/two-agent-loop";
import { Marquee } from "@/components/sections/marquee";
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
        <ContentAgent />
        <LeadsAgent />
        <TwoAgentLoop />
        <ThreeSteps />
      </main>
    </>
  );
}
