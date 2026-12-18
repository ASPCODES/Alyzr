"use client";

import { useEffect, useRef } from "react";
import { PolyField } from "./poly-field";

/** When the hero pins and plays its scroll story (laptops and up). Keep in step with hero-scroll.css. */
export const HERO_PIN_QUERY = "(min-width: 1024px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)";

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

type Props = {
  intro: React.ReactNode;
  left: React.ReactNode;
  center: React.ReactNode;
  right: React.ReactNode;
  landing: React.ReactNode;
  before: React.ReactNode;
};

/**
 * The hero is pinned while you scroll. The headline, the field and the side windows lift away, and the
 * console in the middle travels down into the "After" slot of a before/after view (desktop only).
 */
export function HeroStage({ intro, left, center, right, landing, before }: Props) {
  const track = useRef<HTMLDivElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLDivElement>(null);
  const l = useRef<HTMLDivElement>(null);
  const r = useRef<HTMLDivElement>(null);
  const c = useRef<HTMLDivElement>(null);
  const land = useRef<HTMLDivElement>(null);
  const slot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const els = [track, pin, introRef, field, l, r, c, land, slot].map((x) => x.current);
    if (els.some((e) => !e)) return;
    const [T, P, I, F, L, R, C, LD, S] = els as HTMLDivElement[];
    const mql = matchMedia(HERO_PIN_QUERY);
    const moving = [I, F, L, R, C, LD];
    let geo = { dx: 0, dy: 0, s: 1, u: 1, out: [0, 0, 0, 0] };
    let frame = 0;
    // Shown progress eases toward the scroll position, so the motion glides instead of tracking each wheel tick.
    let shown = 0;
    let last = 0;

    const reset = () =>
      moving.forEach((e) => {
        e.style.transform = "";
        e.style.opacity = "";
      });

    const measure = () => {
      reset();
      S.style.width = S.style.height = "";
      if (!mql.matches) {
        P.style.removeProperty("--u");
        return;
      }
      // Scale the windows to the screen, so a laptop shows them the way a large monitor does.
      const u = clamp(Math.min(innerHeight / 1000, innerWidth / 1360));
      P.style.setProperty("--u", String(Math.max(0.6, u)));
      const pr = P.getBoundingClientRect();
      const cr = C.getBoundingClientRect();
      const col = S.getBoundingClientRect();
      // Fit the console into the After column, and keep it on screen on shorter windows.
      const s = Math.min(col.width / cr.width, (pr.bottom - col.top - 40) / cr.height);
      S.style.width = `${cr.width * s}px`;
      S.style.height = `${cr.height * s}px`;
      const sr = S.getBoundingClientRect();
      // How far each lifting layer must travel to clear the top of the screen.
      const out = [I, F, L, R].map((e) => e.getBoundingClientRect().bottom - pr.top + 60);
      // The windows sit in a scaled box: their own moves are in unscaled pixels.
      const k = Math.max(0.6, u);
      geo = { dx: (sr.left - cr.left) / k, dy: (sr.top - cr.top) / k, s, u: k, out };
    };

    const target = () => clamp(-T.getBoundingClientRect().top / (T.offsetHeight - innerHeight));

    const paint = (p: number) => {
      const a = ease(clamp(p / 0.55)); // the hero lifting away
      const b = ease(clamp((p - 0.04) / 0.62)); // the console travelling
      const k = ease(clamp((p - 0.3) / 0.42)); // the before/after view arriving
      const [oi, of, ol, or] = geo.out;

      I.style.transform = `translate3d(0, ${-a * oi}px, 0)`;
      I.style.opacity = String(1 - a * 1.4);
      F.style.transform = `translate3d(0, ${-a * of}px, 0)`;
      L.style.transform = `translate3d(${-a * 140}px, ${(-a * ol) / geo.u}px, 0) rotate(${-a * 5}deg)`;
      R.style.transform = `translate3d(${a * 140}px, ${(-a * or) / geo.u}px, 0) rotate(${a * 5}deg)`;
      L.style.opacity = R.style.opacity = String(1 - a);
      C.style.transform = `translate3d(${geo.dx * b}px, ${geo.dy * b}px, 0) scale(${1 + (geo.s - 1) * b})`;
      LD.style.transform = `translate3d(0, ${(1 - k) * 140}px, 0)`;
      LD.style.opacity = String(k);
      P.dataset.landed = k > 0.98 ? "true" : "false";
    };

    const tick = (now: number) => {
      frame = 0;
      if (!mql.matches) return;
      const dt = last ? Math.min(64, now - last) : 16;
      last = now;
      const goal = target();
      shown += (goal - shown) * (1 - Math.exp(-dt / 90));
      if (Math.abs(goal - shown) < 0.0004) shown = goal;
      paint(shown);
      if (shown !== goal) frame = requestAnimationFrame(tick);
      else last = 0;
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const onResize = () => {
      measure();
      if (!mql.matches) return;
      shown = target();
      paint(shown);
    };

    // Wait for fonts so the measured slot matches the final layout.
    let alive = true;
    document.fonts.ready.then(() => alive && onResize());
    // The windows slide in on load (28px lower, 2% smaller). Measure again once that ends, or the console lands short.
    const onEntered = (e: AnimationEvent) => {
      if (e.target === e.currentTarget || (e.target as HTMLElement).classList.contains("stage")) onResize();
    };
    P.addEventListener("animationend", onEntered);
    onResize();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onResize);
    mql.addEventListener("change", onResize);
    return () => {
      alive = false;
      cancelAnimationFrame(frame);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onResize);
      P.removeEventListener("animationend", onEntered);
      mql.removeEventListener("change", onResize);
      reset();
    };
  }, []);

  return (
    <div className="hs" ref={track}>
      <div className="hs__pin" ref={pin}>
        <div className="hero__glow" aria-hidden="true" />
        <div className="wrap hero__center hs__intro" ref={introRef}>
          {intro}
        </div>
        <div className="stage e5" id="stage">
          <div className="hs__field" ref={field} aria-hidden="true">
            <PolyField />
          </div>
          <div className="stage__fit">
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
        </div>
        <div className="hs__land" ref={land}>
          <div className="wrap">
            {landing}
            <div className="hs__cols">
              <div className="hs__col">
                <p className="hs__cap">
                  <b>Before</b>
                  <span>A lead list in one tab, post ideas in another, and every reel made by hand.</span>
                </p>
                {before}
              </div>
              <div className="hs__col">
                <p className="hs__cap">
                  <b className="hs__after">After</b>
                  <span>Two agents run your content and your leads. You approve the week in about 30 minutes.</span>
                </p>
                <div className="hs__slot" ref={slot} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
