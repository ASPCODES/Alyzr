"use client";

import { useEffect, useState } from "react";
import { trendGradients, trends } from "@/data/hero";
import { formatCount } from "@/lib/format";
import { every } from "@/lib/motion";

/** Trending posts: view counts tick up, bars shift, and one row at a time is picked. */
export function TrendList() {
  const [rows, setRows] = useState(() => trends.map((t, i) => ({ views: t.views, bar: 30 + i * 8 })));
  const [picked, setPicked] = useState(-1);

  useEffect(() => {
    let pick = 0;
    return every(2600, () => {
      setRows((prev) =>
        prev.map((r) => ({
          views: r.views + Math.round(r.views * (0.004 + Math.random() * 0.01)),
          bar: Math.min(96, 40 + Math.random() * 56),
        })),
      );
      setPicked(pick);
      pick = (pick + 1) % trends.length;
    });
  }, []);

  return (
    <ul className="trends" id="trends">
      {trends.map((t, i) => (
        <li key={t.hook} className={i === picked ? "trend is-picked" : "trend"}>
          <span className="trend__thumb" style={{ background: trendGradients[i] }} />
          <span>
            <span className="trend__hook" style={{ display: "block" }}>
              {t.hook}
            </span>
            <span className="trend__meta">{t.meta}</span>
          </span>
          <span className="trend__views">{formatCount(rows[i].views)}</span>
          <span className="trend__bar">
            <i style={{ width: `${rows[i].bar}%` }} />
          </span>
        </li>
      ))}
    </ul>
  );
}
