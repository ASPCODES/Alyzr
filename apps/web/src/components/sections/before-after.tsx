import type { CSSProperties } from "react";
import { LogoMark } from "@alyzr/ui/brand";
import { afterGains, afterSteps, beforeSteps } from "@/data/compare";

const stagger = (i: number) => ({ "--i": i }) as CSSProperties;

export function BeforeAfter() {
  return (
    <section className="section" id="compare" aria-labelledby="compare-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="compare-h">
            Your growth work, before and after Alyzr.{" "}
            <span className="muted">Same goal, a third of the steps and nobody new on payroll.</span>
          </h2>
        </div>
        <div className="ba">
          <article className="panel ba__side ba__side--before">
            <div className="ba__head">
              <span className="tag">Before · doing it yourself</span>
              <span className="ba__count mono">
                <b>3</b> hires · <b>9</b> steps
              </span>
            </div>
            <ol className="ba__list">
              {beforeSteps.map((s, i) => (
                <li key={s.text} style={stagger(i)}>
                  <span className="ba__n mono">{String(i + 1).padStart(2, "0")}</span>
                  <span className="ba__t">{s.text}</span>
                  {s.hire && <span className="ba__hire mono">hire</span>}
                </li>
              ))}
            </ol>
          </article>
          <div className="ba__bridge" aria-hidden="true">
            <LogoMark />
          </div>
          <article className="panel ba__side ba__side--after">
            <div className="ba__head">
              <span className="tag tag--indigo">After · with Alyzr</span>
              <span className="ba__count mono">
                <b>0</b> hires · <b>3</b> steps
              </span>
            </div>
            <ol className="ba__list ba__list--after">
              {afterSteps.map((s, i) => (
                <li key={s.text} style={stagger(i)}>
                  <span className="ba__check" />
                  <span className="ba__t">
                    {s.text}
                    <small>{s.by}</small>
                  </span>
                </li>
              ))}
            </ol>
            <ul className="ba__gets">
              {afterGains.map((g) => (
                <li key={g.label}>
                  <b>{g.label}</b>
                  <span className="was">{g.was}</span>
                  <span className="now">{g.now}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
