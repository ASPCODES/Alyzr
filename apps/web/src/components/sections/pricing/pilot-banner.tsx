"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ArrowIcon } from "@/components/icons/arrow-icon";
import { formatUsd, pilot } from "@/data/pricing";
import { AgentGlyph } from "./agent-glyph";

type Track = keyof typeof pilot.tracks;
const tracks: { id: Track; label: string }[] = [
  { id: "content", label: "Content pilot" },
  { id: "leads", label: "Leads pilot" },
];
/** Timeline stop where each track starts producing work. */
const startsAt: Record<Track, number> = { content: 1, leads: 2 };

/**
 * The one-time 30-day pilot. Visitors switch between the Content and Leads pilot to see what each
 * includes; the timeline marks the week that track starts, and fills in once it scrolls into view.
 */
export function PilotBanner() {
  const [track, setTrack] = useState<Track>("content");
  const [inView, setInView] = useState(false);
  const rootRef = useRef<HTMLElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(root);
    return () => io.disconnect();
  }, []);

  // Left / right arrows move between the two tabs, as in a native tab list.
  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (i + (e.key === "ArrowRight" ? 1 : -1) + tracks.length) % tracks.length;
    setTrack(tracks[next].id);
    tabRefs.current[next]?.focus();
  };

  const [currency, amount] = [formatUsd(pilot.price).slice(0, 1), formatUsd(pilot.price).slice(1)];

  return (
    <section
      className={`pilot${inView ? " is-in" : ""}`}
      data-track={track}
      aria-labelledby="pilot-h"
      ref={rootRef}
    >
      <div className="pilot__intro">
        <p className="plan__kicker">
          <span className="pilot__flag">New clients</span> One-time · {pilot.days} days from kickoff
        </p>
        <h3 id="pilot-h" className="pilot__title">
          Start with a {pilot.days}-day pilot
        </h3>
        <p className="pilot__desc">Pick Content or Leads, at a smaller volume.</p>
        <p className="plan__price">
          <span className="plan__cur">{currency}</span>
          <span className="plan__amount">{amount}</span>
          <span className="plan__per">one-time</span>
        </p>
        <ul className="pilot__terms">
          {pilot.terms.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <a className="btn btn--primary pilot__btn" href={pilot.cta.href}>
          {pilot.cta.label}
          <ArrowIcon />
        </a>
      </div>

      <div className="pilot__detail">
        <div className="seg" role="tablist" aria-label="Choose a pilot">
          <span className="seg__thumb" aria-hidden="true" />
          {tracks.map((t, i) => (
            <button
              key={t.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`pilot-tab-${t.id}`}
              aria-selected={track === t.id}
              aria-controls="pilot-panel"
              tabIndex={track === t.id ? 0 : -1}
              onClick={() => setTrack(t.id)}
              onKeyDown={(e) => onTabKey(e, i)}
            >
              <AgentGlyph agent={t.id} />
              {t.label}
            </button>
          ))}
        </div>

        <ul className="pilot__list" role="tabpanel" id="pilot-panel" aria-labelledby={`pilot-tab-${track}`} key={track}>
          {pilot.tracks[track].map((item, i) => (
            <li key={item} style={{ "--i": i } as React.CSSProperties}>
              {item}
            </li>
          ))}
        </ul>

        <div className="pilot__both">
          <span className="plan__label">Both pilots</span>
          <ul>
            {pilot.shared.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </div>

      <ol className="pilot__timeline" aria-label="How the 30 days run">
        {pilot.timeline.map((stop, i) => (
          <li
            key={stop.when}
            className={i === startsAt[track] ? "is-start" : undefined}
            style={{ "--i": i } as React.CSSProperties}
          >
            <span className="pilot__when">{stop.when}</span>
            <span className="pilot__what">{stop.what}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
