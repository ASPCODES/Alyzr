"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { boardColumns, captionBlocks, hookStyles, verifiedInbox, videoClips } from "@/data/closing";
import { useReducedMotion } from "@/hooks/use-media-query";

function WindowBar({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="win__bar">
      <i />
      <i />
      <i />
      <span>{title}</span>
      {children}
    </div>
  );
}

/** A scripted cursor: where it is inside its window, and whether it is pressing. */
type Cursor = { x: number; y: number; press: boolean };

const cursorStyle = (c: Cursor) => ({ transform: `translate(${c.x}px, ${c.y}px)` }) as CSSProperties;

/** Where to point at `el`, in the coordinates of its window. */
function pointAt(win: HTMLElement | null, el: HTMLElement | null) {
  if (!win || !el) return null;
  const w = win.getBoundingClientRect();
  const r = el.getBoundingClientRect();
  if (!r.width) return null;
  return { x: r.left - w.left + r.width * 0.55, y: r.top - w.top + r.height * 0.55 };
}

/**
 * Three product windows (content board, verified leads, reel editor) that rise once the band scrolls into view.
 * A cursor then works in the editor (tries hook styles, approves the reel) and in the leads inbox (sends intros).
 */
export function ProductFan() {
  const reduce = useReducedMotion();
  const fanRef = useRef<HTMLDivElement>(null);
  const editorWin = useRef<HTMLDivElement>(null);
  const inboxWin = useRef<HTMLDivElement>(null);
  const chips = useRef<(HTMLElement | null)[]>([]);
  const approve = useRef<HTMLElement>(null);
  const badges = useRef<(HTMLElement | null)[]>([]);
  const [seen, setSeen] = useState(false);
  const [hook, setHook] = useState(0);
  const [approved, setApproved] = useState(false);
  const [lead, setLead] = useState({ on: 1, sent: [] as number[] });
  const [curC, setCurC] = useState<Cursor>({ x: 520, y: 250, press: false });
  const [curR, setCurR] = useState<Cursor>({ x: 300, y: 150, press: false });

  useEffect(() => {
    const fan = fanRef.current;
    if (reduce || !fan) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(fan);
    return () => io.disconnect();
  }, [reduce]);

  // The editor script: try two hook styles, approve the reel, then start over.
  useEffect(() => {
    if (!seen || reduce) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const at = (ms: number, fn: () => void) => timers.push(setTimeout(fn, ms));
    const move = (el: () => HTMLElement | null) => {
      const p = pointAt(editorWin.current, el());
      if (p) setCurC((c) => ({ ...c, ...p }));
    };
    const click = (fn: () => void) => {
      setCurC((c) => ({ ...c, press: true }));
      at(140, () => {
        setCurC((c) => ({ ...c, press: false }));
        fn();
      });
    };
    const run = () => {
      at(1200, () => move(() => chips.current[1]));
      at(2100, () => click(() => setHook(1)));
      at(3400, () => move(() => chips.current[2]));
      at(4300, () => click(() => setHook(2)));
      at(5600, () => move(() => approve.current));
      at(6500, () => click(() => setApproved(true)));
      at(8600, () => move(() => chips.current[0]));
      at(9500, () =>
        click(() => {
          setHook(0);
          setApproved(false);
        }),
      );
      at(10200, run);
    };
    run();
    return () => timers.forEach(clearTimeout);
  }, [seen, reduce]);

  // The inbox script: open a lead and send the intro, three leads in turn.
  useEffect(() => {
    if (!seen || reduce) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const at = (ms: number, fn: () => void) => timers.push(setTimeout(fn, ms));
    const run = () => {
      [1, 2, 3].forEach((row, i) => {
        const t = 1600 + i * 2600;
        at(t, () => {
          const p = pointAt(inboxWin.current, badges.current[row]);
          if (p) setCurR((c) => ({ ...c, ...p }));
        });
        at(t + 900, () => setCurR((c) => ({ ...c, press: true })));
        at(t + 1040, () => {
          setCurR((c) => ({ ...c, press: false }));
          setLead((l) => ({ on: row, sent: [...l.sent, row] }));
        });
      });
      at(1600 + 3 * 2600 + 600, () => setLead({ on: 1, sent: [] }));
      at(1600 + 3 * 2600 + 900, run);
    };
    run();
    return () => timers.forEach(clearTimeout);
  }, [seen, reduce]);

  const style = hookStyles[hook];

  return (
    <div className={seen || reduce ? "fan is-in" : "fan"} aria-hidden="true" ref={fanRef}>
      <div className="win win--l">
        <WindowBar title="Content board" />
        <div className="board">
          {boardColumns.map((col) => (
            <div key={col.title} className="board__col">
              <p>
                {col.title} <b>{col.count}</b>
              </p>
              {col.cards.map((card) => (
                <span key={card.title} className={"moving" in card && card.moving ? "rc rc--move" : "rc"}>
                  <i className={`th t${card.thumb}`} />
                  {card.title}
                </span>
              ))}
            </div>
          ))}
        </div>
        <span className="cursor cursor--l" />
      </div>
      <div className="win win--r" ref={inboxWin}>
        <WindowBar title="Verified leads" />
        <ul className="inbox">
          {verifiedInbox.map(([initials, role, company], i) => (
            <li key={initials} className={i === lead.on ? "on" : undefined}>
              <span className="avatar">{initials}</span>
              <span>
                <b>{role}</b>
                <small>{company}</small>
              </span>
              <em
                className={lead.sent.includes(i) ? "is-sent" : undefined}
                ref={(el) => {
                  badges.current[i] = el;
                }}
              >
                {lead.sent.includes(i) ? "Intro sent" : "Verified"}
              </em>
            </li>
          ))}
        </ul>
        <span className={curR.press ? "cursor cursor--js is-press" : "cursor cursor--js"} style={cursorStyle(curR)} />
      </div>
      <div className="win win--c" ref={editorWin}>
        <WindowBar title="Reel 12 · pricing launch">
          <b className={approved ? "win__ok is-done" : "win__ok"} ref={approve}>
            {approved ? "Approved ✓" : "Approve"}
          </b>
        </WindowBar>
        <div className="editor">
          <div className="editor__phone">
            <div className="reel-bg" />
            <p key={hook}>
              {style.line.map((part, i) => (i % 2 ? <span key={i}>{part}</span> : part))}
            </p>
          </div>
          <div className="editor__tracks">
            <div className="trk">
              <small>Video</small>
              {videoClips.map((c, i) => (
                <i key={c.tone} className={`clip ${c.tone}`} style={{ flex: style.clips[i] }} />
              ))}
            </div>
            <div className="trk">
              <small>Captions</small>
              {captionBlocks.map((flex, i) => (
                <i key={i} className="cap" style={{ flex }} />
              ))}
            </div>
            <div className="trk">
              <small>Music</small>
              <i className="wave" />
            </div>
            <div className="trk">
              <small>Hook</small>
              <span className="hooks">
                {hookStyles.map((h, i) => (
                  <i
                    key={h.label}
                    className={i === hook ? "hk on" : "hk"}
                    ref={(el) => {
                      chips.current[i] = el;
                    }}
                  >
                    {h.label}
                  </i>
                ))}
              </span>
            </div>
            <b className="playhead" />
          </div>
        </div>
        <span
          className={curC.press ? "cursor cursor--js cursor--c is-press" : "cursor cursor--js cursor--c"}
          style={cursorStyle(curC)}
        />
      </div>
    </div>
  );
}
