"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Spotlight } from "@alyzr/ui/components/spotlight";
import { leadChecks, VERIFIED_START } from "@/data/agents";
import { useReducedMotion } from "@/hooks/use-media-query";
import { LeadFlow } from "./lead-flow";

/**
 * `step` counts up through the checks, then past them while the lead shows "Verified"
 * for a few beats, then resets. Each verified lead bumps the counter in the flow panel.
 */
type Verify = { step: number; verified: boolean; count: number };

const CHECKS = leadChecks.length;

const nextBeat = ({ step, verified, count }: Verify): Verify => {
  if (step < CHECKS) {
    step++;
    verified = false;
  }
  if (step === CHECKS) return { step: step + 1, verified: true, count: count + 1 };
  if (step > CHECKS + 3) return { step: 0, verified, count };
  if (step > CHECKS) return { step: step + 1, verified, count };
  return { step, verified, count };
};

/** Lead card being checked line by line, the agent's steps, and the flow into verified leads. */
export function LeadsBoard({ steps }: { steps: ReactNode }) {
  const reduce = useReducedMotion();
  const [beat, setBeat] = useState<Verify>({ step: 0, verified: true, count: VERIFIED_START });

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setBeat(nextBeat), 700);
    return () => clearInterval(id);
  }, [reduce]);

  const checked = reduce ? CHECKS : Math.min(beat.step, CHECKS);
  const verified = reduce || beat.verified;

  return (
    <div className="split split--rev">
      <div className="stack">
        <Spotlight as="article" className="panel card lead-card">
          <div className="card__top">
            <span className="person">
              <span className="avatar">RK</span>
              <span>
                <b>Head of Growth</b>
                <small>Series A fintech · 40 people</small>
              </span>
            </span>
            <span className={verified ? "pill pill--ok" : "pill pill--wait"} id="lead-pill">
              {verified ? "Verified" : "Checking"}
            </span>
          </div>
          <ul className="checks" id="checks">
            {leadChecks.map((c, i) => (
              <li key={c} className={i < checked ? "on" : undefined}>
                <span className="tick" />
                {c}
              </li>
            ))}
          </ul>
        </Spotlight>
        {steps}
      </div>
      <Spotlight className="panel flow-panel">
        <LeadFlow verified={beat.count} />
      </Spotlight>
    </div>
  );
}
