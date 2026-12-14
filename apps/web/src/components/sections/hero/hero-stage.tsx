"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/motion";

/**
 * Three product windows. As the page scrolls, the side windows part and fade
 * and the console in the middle grows (desktop only).
 */
export function HeroStage({ left, center, right }: { left: React.ReactNode; center: React.ReactNode; right: React.ReactNode }) {
  const l = useRef<HTMLDivElement>(null);
  const r = useRef<HTMLDivElement>(null);
  const c = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const L = l.current;
    const R = r.current;
    const C = c.current;
    if (!L || !R || !C || prefersReducedMotion()) return;
    let ticking = false;
    let frame = 0;
    const update = () => {
      ticking = false;
      if (innerWidth < 1024) return;
      const p = Math.min(1, Math.max(0, scrollY / (innerHeight * 0.75)));
      const e = 1 - Math.pow(1 - p, 2);
      L.style.transform = `translate(${-e * 180}px, ${e * 90}px) rotate(${-e * 3}deg)`;
      R.style.transform = `translate(${e * 180}px, ${e * 90}px) rotate(${e * 3}deg)`;
      L.style.opacity = R.style.opacity = String(1 - e * 0.85);
      C.style.transform = `translateY(${-e * 24}px) scale(${1 + e * 0.06})`;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        frame = requestAnimationFrame(update);
      }
    };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", update);
    update();
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", update);
    };
  }, []);

  return (
    <div className="stage e5" id="stage">
      <div className="sw sw--l" aria-hidden="true" ref={l}>
        {left}
      </div>
      <div className="sw__c" id="stage-c" ref={c}>
        {center}
      </div>
      <div className="sw sw--r" aria-hidden="true" ref={r}>
        {right}
      </div>
    </div>
  );
}
