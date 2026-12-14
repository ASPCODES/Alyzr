import { Spotlight } from "@alyzr/ui/components/spotlight";
import { breakdownSpecs, contentSteps } from "@/data/agents";
import { AgentPip, AgentSteps } from "./agent-steps";
import { ClipWall } from "./clip-wall";
import { ReelScript } from "./reel-script";

/** Agent 01: finds what is spreading in the niche and turns it into the startup's own reels. */
export function ContentAgent() {
  return (
    <section className="section" id="content" aria-labelledby="content-h">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">
            <AgentPip color="#FFB020" />
            Agent 01 · Content
          </p>
          <h2 id="content-h">
            The content agent makes reels from what is already working.{" "}
            <span className="muted">In your niche, every day.</span>
          </h2>
        </div>
        <div className="split">
          <Spotlight className="panel wall-panel">
            <ClipWall />
            <div className="scan" aria-hidden="true" />
          </Spotlight>
          <div className="stack">
            <Spotlight as="article" className="panel card">
              <div className="card__top">
                <span className="mono dim">Breakdown · post #2</span>
                <span className="score mono">Hook 9.1</span>
              </div>
              <dl className="specs">
                {breakdownSpecs.map((s) => (
                  <div key={s.term}>
                    <dt>{s.term}</dt>
                    <dd>{s.detail}</dd>
                  </div>
                ))}
              </dl>
              <ReelScript />
            </Spotlight>
            <AgentSteps steps={contentSteps} />
          </div>
        </div>
      </div>
    </section>
  );
}
