import { socialSteps } from "@/data/agents";
import { AgentPip, AgentSteps } from "./agent-steps";
import { ReelShowcase } from "./reel-showcase";

/**
 * Agent 01: a done-for-you personal brand engine for founders on X, LinkedIn and Instagram.
 * It turns the founder's week into content in their voice; a Social Strategist checks every piece.
 */
export function SocialAgent() {
  return (
    <section className="section" id="social" aria-labelledby="social-h">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">
            <AgentPip color="#FFB020" />
            Agent 01 · Social
          </p>
          <h2 id="social-h">The Social agent turns your week into content that grows your brand.</h2>
          <p className="sub social__sub">
            Send one 5-minute voice note a week. The Social agent turns it into posts, threads, carousels and reels in
            your voice, then grows your reach by joining the right conversations. You approve, we publish.
          </p>
        </div>
        <div className="split">
          <div className="panel reels-panel">
            <ReelShowcase />
          </div>
          <div className="stack">
            <AgentSteps steps={socialSteps} />
            <p className="agent-trust">
              <span className="live-dot" aria-hidden="true" />
              Nothing goes live without your approval.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
