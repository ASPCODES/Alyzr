"use client";

import { useEffect, useState } from "react";
import { LogoMark } from "@alyzr/ui/brand";
import { onboardingAccounts } from "@/data/start";
import { useReducedMotion } from "@/hooks/use-media-query";
import { platformIcons } from "./platform-icons";

type RowState = "waiting" | "connecting" | "done";

const ROWS = onboardingAccounts.length;
const label: Record<RowState, string> = { waiting: "Waiting", connecting: "Connecting", done: "Connected" };
const rowClass: Record<RowState, string> = { waiting: "", connecting: " is-connecting", done: " is-done" };

/** Rows that end connected; the next one stays "Connecting" (Instagram and LinkedIn done, X in progress). */
const DONE = 2;

/** Timings, in ms: first start, connecting, pause between rows, done flash. */
const T = { start: 600, connect: 900, next: 350, flash: 600 };

const finalRows: RowState[] = onboardingAccounts.map((_, k) => (k < DONE ? "done" : k === DONE ? "connecting" : "waiting"));

type Progress = { rows: RowState[]; connected: number | null; flash: number | null };

/** Accounts connect one after another, then the card holds at "2 of 3" with X still connecting. */
export function OnboardingCard() {
  const reduce = useReducedMotion();
  const [progress, setProgress] = useState<Progress>({
    rows: Array(ROWS).fill("waiting"),
    connected: null,
    flash: null,
  });

  useEffect(() => {
    if (reduce) return;
    const timers = new Set<ReturnType<typeof setTimeout>>();
    const later = (fn: () => void, ms: number) => {
      const t = setTimeout(() => {
        timers.delete(t);
        fn();
      }, ms);
      timers.add(t);
    };
    let i = 0, phase = 0;
    const step = () => {
      if (i === 0 && phase === 0) setProgress({ rows: Array(ROWS).fill("waiting"), connected: 0, flash: null });
      if (i === DONE) {
        setProgress((p) => ({ ...p, rows: finalRows }));
        return;
      }
      if (i < ROWS) {
        const row = i;
        if (phase === 0) {
          setProgress((p) => ({ ...p, rows: p.rows.map((s, k) => (k === row ? "connecting" : s)) }));
          phase = 1;
          return later(step, T.connect);
        }
        setProgress((p) => ({ rows: p.rows.map((s, k) => (k === row ? "done" : s)), connected: row + 1, flash: row }));
        later(() => setProgress((p) => (p.flash === row ? { ...p, flash: null } : p)), T.flash);
        i++;
        phase = 0;
        return later(step, T.next);
      }
    };
    later(step, T.start);
    return () => timers.forEach(clearTimeout);
  }, [reduce]);

  const rows = reduce ? finalRows : progress.rows;
  const connected = reduce ? DONE : progress.connected;

  return (
    <div className="onb" aria-hidden="true">
      <div className="onb__head">
        <span>
          <i className="onb__dot" />
          Onboarding
        </span>
        <span className="onb__count" data-onb-count>
          {connected ?? 0} of {ROWS}
        </span>
        <span className="onb__who">
          <LogoMark />
          <b>YOU</b>
        </span>
      </div>
      <div className="onb__bar">
        <i data-onb-bar style={connected === null ? undefined : { width: `${(connected / ROWS) * 100}%` }} />
      </div>
      {onboardingAccounts.map((account, k) => {
        const icon = platformIcons[account];
        const state = rows[k];
        return (
          <div
            key={account}
            className={`onb__row${rowClass[state]}${!reduce && progress.flash === k ? " is-flash" : ""}`}
            data-onb
          >
            <span className={icon.tile}>{icon.svg}</span>
            <span className="onb__name">{icon.name}</span>
            <em className="onb__st">
              <i />
              <span>{label[state]}</span>
            </em>
          </div>
        );
      })}
    </div>
  );
}
