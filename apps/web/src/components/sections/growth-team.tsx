import type { CSSProperties } from "react";
import { LogoMark } from "@alyzr/ui/brand";
import { Spotlight } from "@alyzr/ui/components/spotlight";
import { learnings } from "@/data/team";

export function GrowthTeam() {
  return (
    <section className="section section--alt" id="team" aria-labelledby="team-h">
      <div className="wrap">
        <div className="team__head">
          <h2 id="team-h">All the output of a growth team, without hiring one.</h2>
          <p className="sub">
            Research, scripting, editing and outreach are done by two agents and checked by our team. You get what a
            full growth team delivers, minus the salaries.
          </p>
        </div>
        <div className="team__grid">
          <Spotlight as="article" className="panel card team__card">
            <h3>Ask in plain words</h3>
            <p>
              A reel for your launch, a new kind of buyer to go after, a lead list before a sales call. Send one message
              and it gets done. No briefs, no tickets.
            </p>
            <div className="chat" aria-hidden="true">
              <div className="chat__row">
                <span className="avatar">YOU</span>
                <p className="bubble">
                  Can we make a reel about our new pricing, in the style that is working for fintech this week?
                </p>
              </div>
              <div className="chat__row chat__row--bot">
                <LogoMark />
                <p className="bubble bubble--bot">
                  Done. Script and cut are ready, built on this week’s top fintech hook.
                </p>
              </div>
              <div className="chat__task">
                <b>Reel 12</b>
                <span className="mono dim">0:21 · pricing launch</span>
                <span className="chip">Waiting for you</span>
                <span className="approve">Approve</span>
              </div>
            </div>
          </Spotlight>
          <Spotlight as="article" className="panel card team__card">
            <h3>Sharper every week</h3>
            <p>
              Alyzr tracks which reels bring leads and which leads reply, then changes what it makes next, even when you
              don’t ask.
            </p>
            <ul className="learns" aria-hidden="true">
              {learnings.map((l, i) => (
                <li key={l.title} style={{ "--i": i } as CSSProperties}>
                  <span className={l.indigo ? "plus plus--i" : "plus"} />
                  <span>
                    <b>{l.title}</b>
                    <small>{l.source}</small>
                  </span>
                </li>
              ))}
            </ul>
          </Spotlight>
        </div>
        <p className="team__foot">Every request and every improvement is part of your monthly plan.</p>
      </div>
    </section>
  );
}
