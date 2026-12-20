"use client";

import { useEffect, useRef } from "react";
import { LOOP_DWELL_MS, LOOP_TRAVEL_MS, loopLanes, loopSteps, type LoopStep } from "@/data/loop";
import { prefersReducedMotion } from "@/lib/motion";

const SVG_NS = "http://www.w3.org/2000/svg";
const AMBER = "#FFB020";
const INDIGO = "#6366F1";
const ARROW_DEFS =
  '<defs><marker id="ag-ar" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 8 4 0 8Z" fill="#b5b1a7"/></marker></defs>';

/** Edges leaving steps 1, 2 and 6 belong to the Social agent; the rest to the leads agent. */
const edgeColor = (i: number) => (i < 2 || i === 5 ? AMBER : INDIGO);

type Edge = { hot: SVGPathElement; len: number; color: string };

function LoopNode({ node }: { node: LoopStep }) {
  return (
    <div className="ag__node" data-step={node.step} data-lane={node.lane} style={{ gridColumn: node.column }}>
      <span className="ag__n">{node.step}</span>
      <span className="ag__ok" aria-hidden="true" />
      <h3>{node.title}</h3>
      <p>{node.detail}</p>
      <span className="ag__live" aria-hidden="true">
        {node.live}
      </span>
      <i className="ag__bar" aria-hidden="true" />
    </div>
  );
}

/**
 * Panel with both agents' lanes. A token runs step to step: each step lights up for a moment,
 * reports what it did, then hands over along a line that fills in. After step 6 a new week starts.
 * Runs only while the board is on screen.
 */
export function LoopBoard() {
  const weekRef = useRef<HTMLElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const board = boardRef.current, svg = svgRef.current, weekEl = weekRef.current;
    if (!board || !svg) return;
    const nodes = [...board.querySelectorAll<HTMLElement>(".ag__node")].sort(
      (a, b) => Number(a.dataset.step) - Number(b.dataset.step),
    );
    const laneA = board.querySelector(".ag__lane--a")!, laneI = board.querySelector(".ag__lane--i")!;
    const hands = [...board.querySelectorAll<HTMLElement>(".ag__hand")];

    const box = (el: Element) => {
      const b = board.getBoundingClientRect(), r = el.getBoundingClientRect();
      return {
        l: r.left - b.left,
        r: r.right - b.left,
        t: r.top - b.top,
        b: r.bottom - b.top,
        cx: (r.left + r.right) / 2 - b.left,
        cy: (r.top + r.bottom) / 2 - b.top,
      };
    };
    const route = (A: Element, B: Element, back: boolean) => {
      const a = box(A), b = box(B), narrow = innerWidth < 900;
      if (back) return narrow ? `M${a.l} ${a.cy} H${a.l - 22} V${b.cy} H${b.l}` : `M${a.cx} ${a.t} V${b.b}`;
      if (Math.abs(a.cy - b.cy) < 4) return a.cx < b.cx ? `M${a.r} ${a.cy} H${b.l}` : `M${a.l} ${a.cy} H${b.r}`;
      return `M${a.cx} ${a.b} V${b.t}`;
    };

    let edges: Edge[] = [];
    let tok: SVGCircleElement;
    const layout = () => {
      svg.innerHTML = "";
      edges = nodes.map((n, i) => {
        const d = route(n, nodes[(i + 1) % nodes.length], i === nodes.length - 1);
        const base = document.createElementNS(SVG_NS, "path");
        base.setAttribute("d", d);
        base.setAttribute("class", "e");
        base.setAttribute("marker-end", "url(#ag-ar)");
        const hot = document.createElementNS(SVG_NS, "path");
        hot.setAttribute("d", d);
        hot.setAttribute("class", "e-hot");
        hot.setAttribute("stroke", edgeColor(i));
        svg.append(base, hot);
        const len = hot.getTotalLength();
        hot.style.strokeDasharray = String(len);
        hot.style.strokeDashoffset = String(len);
        return { hot, len, color: edgeColor(i) };
      });
      svg.insertAdjacentHTML("afterbegin", ARROW_DEFS);
      tok = document.createElementNS(SVG_NS, "circle");
      tok.setAttribute("r", "5.5");
      tok.setAttribute("class", "tok");
      tok.style.opacity = "0";
      svg.appendChild(tok);
    };

    let step = 0, week = 1, running = false, raf = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const setActive = (i: number) => {
      nodes.forEach((n, k) => {
        n.classList.toggle("is-active", k === i);
        if (k === i) n.classList.remove("is-done");
      });
      laneA.classList.toggle("is-on", i < 3);
      laneI.classList.toggle("is-on", i >= 3);
      nodes[i].style.setProperty("--dwell", `${LOOP_DWELL_MS}ms`);
    };

    const travel = (i: number, done: () => void) => {
      const e = edges[i], t0 = performance.now();
      tok.setAttribute("fill", e.color);
      tok.style.color = e.color;
      tok.style.opacity = "1";
      hands.forEach((h) => h.classList.toggle("is-on", Number(h.dataset.edge) === i + 1));
      const tick = (now: number) => {
        const p = Math.min(1, (now - t0) / LOOP_TRAVEL_MS);
        const q = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2; // ease in-out
        const pt = e.hot.getPointAtLength(q * e.len);
        tok.setAttribute("cx", String(pt.x));
        tok.setAttribute("cy", String(pt.y));
        e.hot.style.strokeDashoffset = String(e.len * (1 - q));
        if (p < 1) raf = requestAnimationFrame(tick);
        else {
          tok.style.opacity = "0";
          done();
        }
      };
      raf = requestAnimationFrame(tick);
    };

    const run = () => {
      if (!running) return;
      setActive(step);
      timer = setTimeout(() => {
        nodes[step].classList.remove("is-active");
        nodes[step].classList.add("is-done");
        travel(step, () => {
          if (step === nodes.length - 1) {
            // Loop closed: next week starts.
            week++;
            if (weekEl) weekEl.textContent = `Week ${week}`;
            nodes.forEach((n) => n.classList.remove("is-done"));
            edges.forEach((e) => (e.hot.style.strokeDashoffset = String(e.len)));
            hands.forEach((h) => h.classList.remove("is-on"));
            step = 0;
          } else {
            step++;
            if (step === 3) hands.forEach((h) => h.classList.remove("is-on"));
          }
          run();
        });
      }, LOOP_DWELL_MS);
    };
    const start = () => {
      if (running) return;
      running = true;
      run();
    };
    const stop = () => {
      running = false;
      clearTimeout(timer);
      cancelAnimationFrame(raf);
    };

    layout();
    if (prefersReducedMotion()) {
      nodes.forEach((n) => n.classList.add("is-done"));
      edges.forEach((e) => (e.hot.style.strokeDashoffset = "0"));
      return;
    }

    let resizeTimer: ReturnType<typeof setTimeout> | undefined;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        const was = running;
        stop();
        layout();
        edges.slice(0, step).forEach((e) => (e.hot.style.strokeDashoffset = "0"));
        if (was) start();
      }, 150);
    };
    addEventListener("resize", onResize);
    const io = new IntersectionObserver((es) => (es[0].isIntersecting ? start() : stop()), { threshold: 0.25 });
    io.observe(board);

    return () => {
      stop();
      io.disconnect();
      removeEventListener("resize", onResize);
      clearTimeout(resizeTimer);
    };
  }, []);

  const lane = (key: "a" | "i") => (
    <div className={`ag__lane ag__lane--${key}`}>
      <span className="ag__label">{loopLanes[key]}</span>
      <div className="ag__row">
        {loopSteps
          .filter((n) => n.lane === key)
          .map((n) => (
            <LoopNode key={n.step} node={n} />
          ))}
      </div>
    </div>
  );

  return (
    <div className="ag panel">
      <div className="ag__top">
        <p className="ag__title">Social Growth brings attention; the Leads agent turns it into booked meetings</p>
        <p className="ag__state">
          <span className="ag__pulse" />
          <span>Running</span> · <b data-ag-week ref={weekRef}>Week 1</b>
        </p>
      </div>
      <div className="ag__board" id="ag-board" ref={boardRef}>
        <svg className="ag__svg" id="ag-svg" aria-hidden="true" ref={svgRef} />
        {lane("a")}
        <div className="ag__mid">
          <span className="ag__hand ag__hand--back" data-edge="6">
            Replies shape next week’s topics
          </span>
          <span className="ag__hand ag__hand--down" data-edge="3">
            Engagers handed over
          </span>
        </div>
        {lane("i")}
      </div>
    </div>
  );
}
