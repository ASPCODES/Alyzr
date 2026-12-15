"use client";

import { useState } from "react";
import { faqs } from "@/data/faq";

/**
 * Accordion of questions. Several can be open at once; the first starts open.
 * Each answer slides open (CSS grid rows 0fr → 1fr) and is inert while closed,
 * so its text stays out of the tab order and the screen reader flow.
 */
export function FaqList() {
  const [open, setOpen] = useState<Set<number>>(() => new Set([0]));
  const allOpen = open.size === faqs.length;

  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <div className="faq">
      <div className="faq__bar">
        <span className="faq__count" aria-live="polite">
          {open.size} of {faqs.length} open
        </span>
        <button
          type="button"
          className="faq__all"
          onClick={() => setOpen(allOpen ? new Set() : new Set(faqs.map((_, i) => i)))}
        >
          {allOpen ? "Close all" : "Open all"}
        </button>
      </div>
      {faqs.map((item, i) => {
        const isOpen = open.has(i);
        return (
          <div key={item.q} className={isOpen ? "qa is-open" : "qa"}>
            <h3 className="qa__h">
              <button
                type="button"
                className="qa__q"
                id={`faq-q-${i}`}
                aria-expanded={isOpen}
                aria-controls={`faq-a-${i}`}
                onClick={() => toggle(i)}
              >
                <span className="qa__n">{String(i + 1).padStart(2, "0")}</span>
                <span className="qa__text">{item.q}</span>
                <span className="qa__icon" aria-hidden="true" />
              </button>
            </h3>
            <div className="qa__a" id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} inert={!isOpen}>
              <div>
                <p>{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
