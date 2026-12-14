"use client";

import { useEffect, useRef } from "react";
import { CLIP_TILE_COUNT, clipHues, clipPlatforms } from "@/data/agents";
import { formatCount } from "@/lib/format";
import { every } from "@/lib/motion";

/** Abstract thumbnail: two soft colour blobs on a dark base, different for every tile. */
const art = (i: number) => {
  const h = clipHues[i % clipHues.length];
  return `radial-gradient(circle at ${20 + ((i * 37) % 60)}% ${25 + ((i * 23) % 50)}%, hsla(${h},95%,62%,.95), transparent 55%),
            radial-gradient(circle at ${80 - ((i * 29) % 50)}% ${85 - ((i * 17) % 40)}%, hsla(${(h + 200) % 360},85%,55%,.85), transparent 60%), #17151f`;
};

const randomViews = () => formatCount(Math.round(20000 + Math.random() * 2000000));
const randomHook = () => (8 + Math.random() * 1.8).toFixed(1);

const tiles = Array.from({ length: CLIP_TILE_COUNT }, (_, i) => ({
  art: art(i),
  platform: clipPlatforms[i % clipPlatforms.length],
  length: `0:${String(12 + ((i * 7) % 40)).padStart(2, "0")}`,
}));

/**
 * Wall of trending clips. View counts and hook scores are random per visit,
 * and every few seconds three clips light up as "picked" while the rest dim.
 */
export function ClipWall() {
  const tileRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const els = tileRefs.current.filter((t): t is HTMLDivElement => !!t);
    els.forEach((t) => {
      t.querySelector(".badge")!.textContent = `Hook ${randomHook()}`;
      t.querySelector("[data-views]")!.textContent = `▶ ${randomViews()}`;
    });
    return every(3600, () => {
      const hits = new Set<number>();
      while (hits.size < 3) hits.add(Math.floor(Math.random() * els.length));
      els.forEach((t, i) => {
        t.classList.toggle("is-hit", hits.has(i));
        t.classList.toggle("is-dim", !hits.has(i));
      });
    });
  }, []);

  return (
    <div className="wall" id="wall" aria-hidden="true">
      {tiles.map((t, i) => (
        <div
          key={i}
          className="clip-tile"
          ref={(el) => {
            tileRefs.current[i] = el;
          }}
        >
          <div className="art" style={{ background: t.art }} />
          <span className="plat">{t.platform}</span>
          <span className="badge">Hook 9.0</span>
          <div className="meta">
            <span data-views>▶ 1.0M</span>
            <span>{t.length}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
