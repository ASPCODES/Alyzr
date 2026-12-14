import { leadsSteps } from "@/data/agents";
import { AgentPip, AgentSteps } from "./agent-steps";
import { LeadsBoard } from "./leads-board";

/** Agent 02: turns the people who watch the content into verified leads. */
export function LeadsAgent() {
  return (
    <section className="section section--alt" id="leads" aria-labelledby="leads-h">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">
            <AgentPip color="#6366F1" />
            Agent 02 · Leads
          </p>
          <h2 id="leads-h">
            The leads agent turns viewers into verified leads.{" "}
            <span className="muted">Nobody gets an email until they check out.</span>
          </h2>
        </div>
        <LeadsBoard steps={<AgentSteps steps={leadsSteps} />} />
      </div>
    </section>
  );
}
