"use client";

import { Fragment, useState } from "react";
import { marqueeItems } from "@/data/marquee";

/** Endless row of formats. The list is rendered twice so the loop is seamless. */
export function Marquee() {
  const [paused, setPaused] = useState(false);

  const items = (copy: number) =>
    marqueeItems.map((label, i) => (
      <Fragment key={`${copy}-${label}`}>
        <span aria-hidden={copy === 1 || undefined}>{label}</span>
        <span className={`sq sq--${i % 2 ? "i" : "a"}`} aria-hidden={copy === 1 || undefined} />
      </Fragment>
    ));

  return (
    <section className={paused ? "strip is-paused" : "strip"} aria-label="Formats and niches Alyzr makes content for">
      <div className="marquee" id="marquee">
        <div className="marquee__track">
          {items(0)}
          {items(1)}
        </div>
      </div>
      <button
        className="marquee__pause"
        type="button"
        aria-pressed={paused}
        aria-label={paused ? "Play the moving row" : "Pause the moving row"}
        onClick={() => setPaused((p) => !p)}
      >
        <svg viewBox="0 0 12 12" aria-hidden="true">
          <path d="M3.5 2v8M8.5 2v8" />
        </svg>
      </button>
    </section>
  );
}
