"use client";

import { Fragment, useEffect, useState } from "react";
import { reelCaptions } from "@/data/hero";
import { useReducedMotion } from "@/hooks/use-media-query";

type RenderState = { progress: number; label: string; percent: string };

const STILL: RenderState = { progress: 100, label: "Ready", percent: "100%" };

/** Phone preview: caption words light up karaoke-style while the edit renders. */
export function ReelPreview() {
  const reduce = useReducedMotion();
  const [caption, setCaption] = useState(0);
  const [shown, setShown] = useState(0); // number of words lit
  const [render, setRender] = useState<RenderState | null>(null); // null until the first tick

  useEffect(() => {
    if (reduce) return;
    let ci = 0;
    let wi = 0;
    let prog = 0;
    const id = setInterval(() => {
      const len = reelCaptions[ci].length;
      if (wi < len) setShown(++wi);
      else if (wi++ > len + 3) {
        ci = (ci + 1) % reelCaptions.length;
        wi = 0;
        setCaption(ci);
        setShown(0);
      }
      prog = (prog + 1.4) % 100;
      const pct = Math.min(100, Math.round(prog * 1.3));
      setRender({ progress: prog, label: pct >= 100 ? "Ready for approval" : "Editing", percent: `${pct}%` });
    }, 320);
    return () => clearInterval(id);
  }, [reduce]);

  const words = reelCaptions[reduce ? 0 : caption];
  const lit = reduce ? words.length : shown;
  const state = reduce ? STILL : render;

  return (
    <div className="pane pane--reel">
      <div className="phone">
        <div className="phone__screen">
          <div className="reel-bg" />
          <div className="reel-caption" id="reel-caption">
            {words.map((w, i) => {
              const hi = i === words.length - 1 || i === 2;
              const cls = [hi && "hi", i < lit && "on"].filter(Boolean).join(" ");
              return (
                <Fragment key={`${caption}-${i}`}>
                  <span className={cls || undefined}>{w}</span>{" "}
                </Fragment>
              );
            })}
          </div>
          <div className="reel-meta">
            <span className="mono">Reel 07 · 0:23</span>
          </div>
          <div className="reel-progress">
            <i id="reel-bar" style={state ? { width: `${state.progress}%` } : undefined} />
          </div>
        </div>
      </div>
      <div className="render mono">
        <span id="render-label">{state?.label ?? "Editing"}</span>
        <span id="render-pct">{state?.percent ?? "0%"}</span>
      </div>
    </div>
  );
}
