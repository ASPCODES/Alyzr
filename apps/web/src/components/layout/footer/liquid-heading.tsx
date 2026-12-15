"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/motion";

/**
 * Closing headline that ripples like liquid under a moving pointer.
 * Faster movement makes a bigger ripple; it settles back to still text on its own.
 * The SVG filter is referenced from CSS as `filter: url(#liquid)` on `.liquid`.
 */
export function LiquidHeading({ id, children }: { id: string; children: React.ReactNode }) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const mapRef = useRef<SVGFEDisplacementMapElement>(null);
  const noiseRef = useRef<SVGFETurbulenceElement>(null);

  useEffect(() => {
    const heading = headingRef.current, map = mapRef.current, noise = noiseRef.current;
    if (!heading || !map || !noise || prefersReducedMotion()) return;
    let target = 0, cur = 0, raf = 0, seedT = 0, lx = 0, ly = 0;
    const run = () => {
      cur += (target - cur) * 0.12;
      target *= 0.92;
      seedT += 0.02;
      map.setAttribute("scale", cur.toFixed(2));
      noise.setAttribute(
        "baseFrequency",
        `${(0.012 + Math.sin(seedT) * 0.003).toFixed(4)} ${(0.04 + Math.cos(seedT) * 0.01).toFixed(4)}`,
      );
      if (cur > 0.05 || target > 0.05) raf = requestAnimationFrame(run);
      else {
        map.setAttribute("scale", "0");
        raf = 0;
      }
    };
    const onMove = (e: PointerEvent) => {
      const v = Math.min(40, Math.hypot(e.clientX - lx, e.clientY - ly));
      lx = e.clientX;
      ly = e.clientY;
      target = Math.max(target, 6 + v * 0.9);
      if (!raf) raf = requestAnimationFrame(run);
    };
    heading.addEventListener("pointermove", onMove);
    return () => {
      heading.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <filter id="liquid" x="-5%" y="-20%" width="110%" height="140%">
          <feTurbulence
            ref={noiseRef}
            id="liquid-noise"
            type="fractalNoise"
            baseFrequency="0.012 0.04"
            numOctaves={2}
            seed={4}
            result="n"
          />
          <feDisplacementMap
            ref={mapRef}
            id="liquid-map"
            in="SourceGraphic"
            in2="n"
            scale={0}
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </svg>
      <h2 id={id} className="liquid" data-liquid ref={headingRef}>
        {children}
      </h2>
    </>
  );
}
