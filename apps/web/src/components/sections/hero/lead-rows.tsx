"use client";

import { useEffect, useState } from "react";
import { leadPeople } from "@/data/hero";
import { useMediaQuery, useReducedMotion } from "@/hooks/use-media-query";

type Row = { id: number; person: (typeof leadPeople)[number]; verified: boolean };

/** The first `count` people, newest on top, already verified. */
const initialRows = (count: number): Row[] =>
  Array.from({ length: count }, (_, i) => ({ id: i, person: leadPeople[i], verified: true })).reverse();

/** Viewers arrive as leads every few seconds, show "Checking", then turn "Verified". */
export function LeadRows() {
  const reduce = useReducedMotion();
  const max = useMediaQuery("(max-width: 639px)") ? 3 : 4;
  const [rows, setRows] = useState<Row[] | null>(null); // null until the first new lead

  useEffect(() => {
    if (reduce) return;
    const maxRows = () => (innerWidth < 640 ? 3 : 4);
    let next = maxRows();
    const timers = new Set<ReturnType<typeof setTimeout>>();
    const addLead = () => {
      const id = next++;
      const row: Row = { id, person: leadPeople[id % leadPeople.length], verified: false };
      setRows((prev) => [row, ...(prev ?? initialRows(maxRows()))].slice(0, maxRows()));
      const t = setTimeout(() => {
        timers.delete(t);
        setRows((prev) => prev && prev.map((r) => (r.id === id ? { ...r, verified: true } : r)));
      }, 1400);
      timers.add(t);
    };
    const interval = setInterval(addLead, 3000);
    return () => {
      clearInterval(interval);
      timers.forEach(clearTimeout);
    };
  }, [reduce]);

  return (
    <ul className="leadrows" id="leadrows">
      {(rows ?? initialRows(max)).map(({ id, person: [initials, role, company, signal], verified }) => (
        <li key={id} className="leadrow">
          <span className="avatar">{initials}</span>
          <span>
            <b>{role}</b>
            <small>{company}</small>
          </span>
          <span className="sig">{signal}</span>
          <span className={verified ? "pill pill--ok" : "pill pill--wait"}>{verified ? "Verified" : "Checking"}</span>
        </li>
      ))}
    </ul>
  );
}
