"use client";

import { useEffect, useRef } from "react";

/** Reels shown in the showcase. Add more here; files live in public/assets/reels (9:16, no audio). */
const REELS = [
  { src: "/assets/reels/alyzr.mp4", poster: "/assets/reels/alyzr.jpg" },
  { src: "/assets/reels/founder.mp4", poster: "/assets/reels/founder.jpg" },
  { src: "/assets/reels/how-os-works.mp4", poster: "/assets/reels/how-os-works.jpg" },
];

type Shape = "tall" | "portrait" | "square";

/** Tile crops per row: mostly 9:16, a few 4:5 and 1:1. Each row also takes the reels in its own order. */
const ROWS: { order: number[]; shapes: Shape[] }[] = [
  { order: [0, 1, 2], shapes: ["tall", "portrait", "tall", "tall", "square", "tall", "tall", "tall", "portrait"] },
  { order: [2, 1, 0], shapes: ["tall", "tall", "square", "tall", "portrait", "tall", "tall", "square", "tall"] },
];

/**
 * Two rows of looping reels drifting in opposite directions; hovering pauses them.
 * Each row holds one set of tiles twice, so moving it by half its width loops without a seam.
 * Videos play only while on screen, and not at all when the visitor prefers reduced motion.
 */
export function ReelShowcase() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const videos = [...root.querySelectorAll("video")];
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const visible = new Set<HTMLVideoElement>();

    const sync = (v: HTMLVideoElement) => {
      if (visible.has(v) && !reduce.matches) {
        v.muted = true;
        v.play().catch(() => {});
      } else if (!v.paused) v.pause();
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const v = e.target as HTMLVideoElement;
          if (e.isIntersecting) visible.add(v);
          else visible.delete(v);
          sync(v);
        }
      },
      { rootMargin: "80px" },
    );
    videos.forEach((v) => io.observe(v));
    const onReduce = () => videos.forEach(sync);
    reduce.addEventListener("change", onReduce);

    return () => {
      io.disconnect();
      reduce.removeEventListener("change", onReduce);
      videos.forEach((v) => v.pause());
    };
  }, []);

  return (
    <div className="reels" ref={rootRef} role="img" aria-label="Sample reels">
      {ROWS.map((row, r) => {
        const set = row.shapes.map((shape, i) => ({ shape, reel: REELS[row.order[i % row.order.length] % REELS.length] }));
        return (
          <div key={r} className={`reels__row${r % 2 ? " reels__row--rev" : ""}`}>
            <div className="reels__track">
              {[...set, ...set].map((t, i) => (
                <div key={i} className={`reels__tile reels__tile--${t.shape}`}>
                  <video
                    src={t.reel.src}
                    poster={t.reel.poster}
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    disablePictureInPicture
                    disableRemotePlayback
                    tabIndex={-1}
                    aria-hidden="true"
                  />
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
