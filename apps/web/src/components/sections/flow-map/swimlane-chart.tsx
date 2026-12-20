"use client";

import { Fragment, useEffect, useRef, useState, type CSSProperties } from "react";
import { alyzrSegments, flowLanes, flowModes, topLaneLabel, type FlowMode } from "@/data/flow-map";
import { useReducedMotion } from "@/hooks/use-media-query";

/* Lane heights come from CSS (--fm-top, --fm-lane), so the chart can shrink to fit a short screen. */
const SVG_NS = "http://www.w3.org/2000/svg";
const ARROW_DEFS =
  '<defs><marker id="fm-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 8 4 0 8Z" fill="currentColor"/></marker></defs>';

/** When the chart pins and its mode follows the scroll. Keep in step with flow-map.css. */
const PIN_QUERY = "(min-width: 1024px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)";
/** Share of the pinned scroll after which the chart switches to Alyzr. */
const SWITCH_AT = 0.42;

/** The mode the scroll position asks for, or null when the chart is not pinned. */
function scrollMode(root: HTMLElement | null): FlowMode | null {
  const track = root?.closest<HTMLElement>(".fm-track");
  if (!track || !matchMedia(PIN_QUERY).matches) return null;
  const run = track.offsetHeight - innerHeight;
  const p = run > 0 ? -track.getBoundingClientRect().top / run : 0;
  return p < SWITCH_AT ? "today" : "alyzr";
}

/** One drawing of the chart. `version` changes on every redraw so the nodes mount fresh and animate in. */
type Drawing = { mode: FlowMode; animate: boolean; version: number };

const statusFor = (mode: FlowMode) => {
  const { steps, outcome } = flowModes[mode];
  return (
    <>
      <b>{mode === "alyzr" ? "Your startup with Alyzr" : "Your startup today"}</b>, post to customer · <b>{steps} steps</b>{" "}
      for people · <span className={mode === "alyzr" ? "good" : "bad"}>{outcome}</span>
    </>
  );
};

/** Swimlane chart: today vs run by Alyzr. Nodes are rendered from data; the connecting lines are measured and drawn. */
export function SwimlaneChart() {
  const reduce = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const areaRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const topRef = useRef<HTMLDivElement>(null);
  const noteRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [drawing, setDrawing] = useState<Drawing | null>(null);

  // With reduced motion the chart is drawn straight away, without animation.
  const shown = drawing ?? (reduce ? { mode: "alyzr" as const, animate: false, version: 0 } : null);
  // Before the first drawing the toggle shows "today", where the scroll story starts.
  const mode = shown?.mode ?? "today";
  const redraw = (next: FlowMode, animate: boolean) =>
    setDrawing((prev) => ({ mode: next, animate, version: (prev?.version ?? 0) + 1 }));

  // First drawing waits until the chart is on screen.
  useEffect(() => {
    const root = rootRef.current;
    if (reduce || !root) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          const first = scrollMode(root) ?? "alyzr";
          setDrawing((prev) => ({ mode: prev?.mode ?? first, animate: true, version: (prev?.version ?? 0) + 1 }));
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(root);
    return () => io.disconnect();
  }, [reduce]);

  // While pinned, scrolling switches the chart: today first, then run by Alyzr. A click still works in between.
  useEffect(() => {
    if (reduce) return;
    let last: FlowMode | null = null;
    let frame = 0;
    const check = () => {
      frame = 0;
      const want = scrollMode(rootRef.current);
      if (!want || want === last) return;
      last = want;
      // Before the first drawing there is nothing to switch; the observer above starts in the right mode.
      setDrawing((prev) => (!prev || prev.mode === want ? prev : { mode: want, animate: true, version: prev.version + 1 }));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    addEventListener("scroll", onScroll, { passive: true });
    check();
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", onScroll);
    };
  }, [reduce]);

  // Lines depend on layout, so redraw (without animation) after a resize.
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const onResize = () => {
      clearTimeout(timer);
      timer = setTimeout(
        // Nothing to redraw until the chart has been drawn once.
        () => setDrawing((prev) => (prev ? { mode: prev.mode, animate: false, version: prev.version + 1 } : prev)),
        150,
      );
    };
    addEventListener("resize", onResize);
    return () => {
      removeEventListener("resize", onResize);
      clearTimeout(timer);
    };
  }, []);

  // Measure the rendered nodes, draw the connectors and the runner, then fade everything in.
  useEffect(() => {
    const area = areaRef.current, svg = svgRef.current, top = topRef.current;
    if (!shown || !area || !svg || !top) return;
    const { mode, animate } = shown;
    const boxes = nodeRefs.current.slice(0, flowModes[mode].nodes.length).filter((b): b is HTMLDivElement => !!b);
    const frames: number[] = [];
    const frame = (fn: () => void) => frames.push(requestAnimationFrame(fn));

    svg.innerHTML = "";
    const note = noteRef.current;
    if (note) frame(() => frame(() => note.classList.add("in")));

    frame(() => {
      const ar = area.getBoundingClientRect();
      const rect = (el: Element) => {
        const r = el.getBoundingClientRect();
        return {
          l: r.left - ar.left,
          r: r.right - ar.left,
          t: r.top - ar.top,
          b: r.bottom - ar.top,
          cy: (r.top + r.bottom) / 2 - ar.top,
          cx: (r.left + r.right) / 2 - ar.left,
        };
      };
      svg.innerHTML = ARROW_DEFS;
      const add = (d: string, cls: string, delay: number) => {
        const p = document.createElementNS(SVG_NS, "path");
        p.setAttribute("d", d);
        if (cls) p.setAttribute("class", cls);
        svg.appendChild(p);
        if (animate) {
          p.style.setProperty("--len", String(p.getTotalLength()));
          p.style.setProperty("--d", `${delay}s`);
          p.classList.add("draw");
        }
        return p;
      };

      const R = boxes.map(rect);
      if (mode === "alyzr") {
        const tb = rect(top);
        R.forEach((n, i) => add(`M${n.cx} ${tb.b} V${n.t}`, "v", animate ? 0.15 + i * 0.22 : 0));
      }
      let full = "";
      for (let i = 0; i < R.length - 1; i++) {
        const a = R[i], b = R[i + 1], mx = (a.r + b.l) / 2;
        const seg =
          Math.abs(a.cy - b.cy) < 1 ? `M${a.r} ${a.cy} H${b.l - 2}` : `M${a.r} ${a.cy} H${mx} V${b.cy} H${b.l - 2}`;
        const p = add(seg, "", animate ? 0.35 + i * 0.22 : 0);
        p.setAttribute("marker-end", "url(#fm-arrow)");
        p.style.color = mode === "alyzr" ? "#14141a" : "#b9b5ad";
        full += i ? seg.replace(/^M[^H]+/, "") : seg;
      }
      if (!reduce && full) {
        const c = document.createElementNS(SVG_NS, "circle");
        c.setAttribute("r", "4.5");
        c.setAttribute("class", "runner");
        c.innerHTML = `<animateMotion dur="${mode === "alyzr" ? 3.2 : 6}s" repeatCount="indefinite" path="${full}"/>`;
        svg.appendChild(c);
      }
      frame(() => {
        top.classList.add("in");
        boxes.forEach((b) => b.classList.add("in"));
      });
    });

    return () => frames.forEach(cancelAnimationFrame);
    // `shown` is rebuilt every render; its fields are what matter.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shown?.mode, shown?.animate, shown?.version, reduce]);

  const nodes = flowModes[mode].nodes;

  return (
    <div className="fm panel" data-mode={mode} ref={rootRef}>
      <div className="fm__top">
        <div className="fm__toggle" role="group" aria-label="Compare">
          {(["today", "alyzr"] as const).map((m) => (
            <button
              key={m}
              type="button"
              data-mode={m}
              aria-pressed={m === mode}
              onClick={() => m !== mode && redraw(m, !reduce)}
            >
              {m === "today" ? "How it runs today" : "Run by Alyzr"}
            </button>
          ))}
        </div>
        <p className="fm__status">
          <span className="fm__dot" />
          <span data-status>{shown && statusFor(mode)}</span>
        </p>
      </div>
      <div className="fm__scroll">
        <div
          className="fm__canvas"
          id="fm-canvas"
          role="img"
          aria-label="Swimlane chart comparing how a startup gets customers today with how it runs with Alyzr"
        >
          <div className="fm__lane fm__lane--top">
            <span>{topLaneLabel[mode]}</span>
          </div>
          {flowLanes.map((lane) => (
            <div key={lane} className="fm__lane">
              <span>{lane}</span>
            </div>
          ))}
          <div className="fm__area" id="fm-area" ref={areaRef}>
            <svg className="fm__svg" id="fm-svg" ref={svgRef} />
            {shown && (
              <Fragment key={`${shown.mode}-${shown.version}`}>
                {mode === "alyzr" ? (
                  <div className="fm__bar" ref={topRef}>
                    {alyzrSegments.map(([title, detail], i) => (
                      <div key={title} className={nodes.some((n) => n.segment === i) ? "fm__seg hot" : "fm__seg"}>
                        <b>{title}</b>
                        <small>{detail}</small>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="fm__empty" ref={topRef}>
                    Nothing runs on its own. Every step waits for a person.
                  </div>
                )}
                {mode === "alyzr" && (
                  <div className="fm__empty fm__note" ref={noteRef} style={{ top: "calc(var(--fm-top) + 1.5 * var(--fm-lane) - 24px)" }}>
                    Nothing to do here. The Social agent drafts, edits and schedules.
                  </div>
                )}
                {nodes.map((n, i) => (
                  <div
                    key={n.label}
                    ref={(el) => {
                      nodeRefs.current[i] = el;
                    }}
                    className="fm__node"
                    style={
                      {
                        left: `calc(${n.x}% - 64px)`,
                        top: `calc(var(--fm-top) + ${n.lane} * var(--fm-lane) + (var(--fm-lane) - 52px) / 2)`,
                        "--d": `${shown.animate ? 0.25 + i * 0.22 : 0}s`,
                      } as CSSProperties
                    }
                  >
                    {n.label}
                  </div>
                ))}
              </Fragment>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
