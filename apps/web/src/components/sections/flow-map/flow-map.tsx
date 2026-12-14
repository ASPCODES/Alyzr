import { SwimlaneChart } from "./swimlane-chart";

export function FlowMap() {
  return (
    <section className="section" id="flow" aria-labelledby="flow-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="flow-h">Alyzr maps how your startup grows, then runs it.</h2>
        </div>
        <SwimlaneChart />
      </div>
    </section>
  );
}
