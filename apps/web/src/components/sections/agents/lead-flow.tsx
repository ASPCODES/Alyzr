"use client";

import { useEffect, useRef } from "react";
import { LogoMark } from "@alyzr/ui/brand";
import { leadSources } from "@/data/agents";
import { useReducedMotion } from "@/hooks/use-media-query";

const DOT_COUNT = 14;
/** Size of the SVG's viewBox; the paths are drawn in these units. */
const VIEW_W = 600;
const VIEW_H = 420;

/** Colour of a dot by progress: amber (attention), then indigo (lead), then green once verified. */
const dotColor = (t: number) => (t < 0.45 ? "#FFB020" : t < 0.8 ? "#8b8df7" : "#3ddc97");

/** Viewers, engagers and buyer matches flow into the mark and come out as verified leads. */
export function LeadFlow({ verified }: { verified: number }) {
  const reduce = useReducedMotion();
  const svgRef = useRef<SVGSVGElement>(null);
  const dotsRef = useRef<HTMLDivElement>(null);
  const pathRefs = useRef<(SVGPathElement | null)[]>([]);

  useEffect(() => {
    const svg = svgRef.current, dotsEl = dotsRef.current;
    const paths = pathRefs.current.filter((p): p is SVGPathElement => !!p);
    if (reduce || !svg || !dotsEl || paths.length < 3) return;
    const dots = [...dotsEl.children].map((el, i) => ({
      el: el as HTMLElement,
      path: paths[i % 3],
      t: Math.random(),
      speed: 0.0025 + Math.random() * 0.002,
    }));
    let raf = 0;
    const tick = () => {
      if (getComputedStyle(svg).display !== "none") {
        const sb = svg.getBoundingClientRect(), pb = dotsEl.getBoundingClientRect();
        const sx = sb.width / VIEW_W, sy = sb.height / VIEW_H;
        dots.forEach((d) => {
          d.t += d.speed;
          if (d.t > 1) {
            d.t = 0;
            d.path = paths[Math.floor(Math.random() * 3)];
          }
          const pt = d.path.getPointAtLength(d.t * d.path.getTotalLength());
          const color = dotColor(d.t);
          d.el.style.left = `${sb.left - pb.left + pt.x * sx}px`;
          d.el.style.top = `${sb.top - pb.top + pt.y * sy}px`;
          d.el.style.background = color;
          d.el.style.boxShadow = `0 0 10px ${color}`;
          d.el.style.opacity = String(d.t > 0.93 ? (1 - d.t) * 14 : 1);
        });
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduce]);

  const paths = [
    "M20 70 C 200 70, 220 210, 300 210 S 420 210, 580 210",
    "M20 210 L 580 210",
    "M20 350 C 200 350, 220 210, 300 210 S 420 210, 580 210",
  ];

  return (
    <div className="flow" aria-hidden="true">
      <svg className="flow__lines" viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} preserveAspectRatio="none" ref={svgRef}>
        <defs>
          <linearGradient id="fl" x1="0" x2="1">
            <stop offset="0" stopColor="#FFB020" />
            <stop offset="1" stopColor="#6366F1" />
          </linearGradient>
        </defs>
        {paths.map((d, i) => (
          <path
            key={d}
            id={`p${i + 1}`}
            d={d}
            ref={(el) => {
              pathRefs.current[i] = el;
            }}
          />
        ))}
      </svg>
      <div className="flow__in">
        {leadSources.map((s) => (
          <div key={s.label} className="src">
            <b>{s.count}</b>
            <span>{s.label}</span>
          </div>
        ))}
      </div>
      <div className="flow__core">
        <LogoMark className="spin-soft" />
        <span className="mono">verify</span>
      </div>
      <div className="flow__out">
        <div className="out">
          <b id="vcount">{verified}</b>
          <span>Verified leads</span>
        </div>
      </div>
      <div className="dots" id="dots" ref={dotsRef}>
        {!reduce && Array.from({ length: DOT_COUNT }, (_, i) => <i key={i} />)}
      </div>
    </div>
  );
}
