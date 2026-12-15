"use client";

import { useEffect, useRef, useState } from "react";
import { boardColumns, captionBlocks, verifiedInbox, videoClips } from "@/data/closing";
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

/** Three product windows (content board, verified leads, reel editor) that rise once the band scrolls into view. */
export function ProductFan() {
  const reduce = useReducedMotion();
  const fanRef = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);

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
      <div className="win win--r">
        <WindowBar title="Verified leads" />
        <ul className="inbox">
          {verifiedInbox.map(([initials, role, company], i) => (
            <li key={initials} className={i === 1 ? "on" : undefined}>
              <span className="avatar">{initials}</span>
              <span>
                <b>{role}</b>
                <small>{company}</small>
              </span>
              <em>Verified</em>
            </li>
          ))}
        </ul>
        <span className="cursor cursor--r" />
      </div>
      <div className="win win--c">
        <WindowBar title="Reel 12 · pricing launch">
          <b className="win__ok">Approve</b>
        </WindowBar>
        <div className="editor">
          <div className="editor__phone">
            <div className="reel-bg" />
            <p>
              Our pricing <span>changed</span>. Here is <span>why</span>.
            </p>
          </div>
          <div className="editor__tracks">
            <div className="trk">
              <small>Video</small>
              {videoClips.map((c) => (
                <i key={c.tone} className={`clip ${c.tone}`} style={{ flex: c.flex }} />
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
              <i className="hook">Contrarian claim · 0:00–0:02</i>
            </div>
            <b className="playhead" />
          </div>
        </div>
      </div>
    </div>
  );
}
