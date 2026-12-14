import { LoopBoard } from "./loop-board";

/** How the content agent and the leads agent feed each other, week after week. */
export function TwoAgentLoop() {
  return (
    <section className="section ag-sec" id="loop" aria-labelledby="loop-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="loop-h">How the two agents work together.</h2>
          <p className="lead">
            Content brings in warm attention. The leads agent turns that attention into booked meetings, and what buyers
            reply shapes next week’s content. Most tools do one half, Alyzr runs the whole loop.
          </p>
        </div>
        <LoopBoard />
      </div>
    </section>
  );
}
