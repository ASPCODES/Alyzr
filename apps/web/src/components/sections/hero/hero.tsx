import { LogoMark } from "@alyzr/ui/brand";
import { ArrowIcon } from "@/components/icons/arrow-icon";
import { bookCallHref } from "@/data/navigation";
import { beforeNotes, beforeSheet, calendarRows, inboxRows } from "@/data/hero";
import { HeroStage } from "./hero-stage";
import { LeadRows } from "./lead-rows";
import { ReelPreview } from "./reel-preview";
import { TrendList } from "./trend-list";

export function Hero() {
  return (
    <section className="hero hero--stage" data-enter aria-labelledby="hero-h">
      <HeroStage
        intro={
          <>
            <p className="pill-label hero__label e1">
              <LogoMark />
              AI growth team for startups
            </p>
            <h1 id="hero-h" className="e2">
              <span className="hero__line">
                We build your <span className="c-amber">audience</span>
              </span>{" "}
              <span className="hero__line">
                and find your <span className="c-indigo">buyers</span>.
              </span>
            </h1>
            <p className="lead e3">
              Our Social Growth agent writes your posts, threads and reels, joins the right conversations and tracks who
              reaches out. Our Leads agent finds verified buyers, sends outreach and books meetings. AI does the work, our
              team checks it, and you just approve.
            </p>
            <div className="btn-row e4">
              <a className="btn btn--primary" href={bookCallHref}>
                Get your free Growth Snapshot
                <ArrowIcon />
              </a>
              <a className="btn btn--secondary" href="#pricing">
                See pricing
              </a>
            </div>
          </>
        }
        left={<ContentCalendar />}
        center={<GrowthConsole />}
        right={<LeadInbox />}
        landing={
          <h2 className="hs__title" id="hs-h">
            Most founders do growth by hand. <span className="muted">With Alyzr, you just approve.</span>
          </h2>
        }
        before={<BeforeDesk />}
      />
    </section>
  );
}

function WindowBar({ title, chip, ok }: { title: string; chip: string; ok?: boolean }) {
  return (
    <div className="sw__bar">
      <i />
      <i />
      <i />
      <span>{title}</span>
      <b className={ok ? "sw__chip sw__chip--ok" : "sw__chip"}>{chip}</b>
    </div>
  );
}

function ContentCalendar() {
  return (
    <>
      <WindowBar title="Content calendar" chip="Week of Dec 15" />
      <div className="cal">
        <div className="cal__h">
          <span />
          {["Mon", "Tue", "Wed", "Thu", "Fri"].map((d) => (
            <span key={d}>{d}</span>
          ))}
        </div>
        {calendarRows.map((row) => (
          <div className="cal__r" key={row.channel}>
            <small>{row.channel}</small>
            {row.events.map((ev) => (
              <i
                key={ev.label}
                className={`ev ev--${ev.tone}${"live" in ev && ev.live ? " ev--live" : ""}`}
                style={{ gridColumn: ev.cols }}
              >
                {ev.label}
              </i>
            ))}
          </div>
        ))}
      </div>
    </>
  );
}

function LeadInbox() {
  return (
    <>
      <WindowBar title="Lead inbox" chip="12 new" ok />
      <ul className="inbox">
        {inboxRows.map((r) => (
          <li key={r.initials} className={"on" in r && r.on ? "on" : undefined}>
            <span className="avatar">{r.initials}</span>
            <span>
              <b>{r.role}</b>
              <small>{r.company}</small>
            </span>
            <em>Verified</em>
          </li>
        ))}
      </ul>
    </>
  );
}

/** The live Alyzr console in the middle window. */
function GrowthConsole() {
  return (
    <div
      className="app"
      role="img"
      aria-label="The Alyzr console: trending posts in a niche, a reel being edited from one of them, and viewers turning into verified leads"
    >
      <div className="app__bar">
        <span className="app__dots">
          <i />
          <i />
          <i />
        </span>
        <span className="app__path">alyzr / your-startup / growth</span>
        <span className="app__status">
          <span className="live-dot" />2 agents running
        </span>
      </div>
      <div className="app__body">
        <div className="pane pane--trends">
          <div className="pane__head">
            <span className="tag tag--amber">Social agent</span>
            <span className="mono dim">Trending · B2B SaaS</span>
          </div>
          <TrendList />
        </div>
        <ReelPreview />
        <div className="pane pane--leads">
          <div className="pane__head">
            <span className="tag tag--indigo">Leads agent</span>
            <span className="mono dim">Viewers → verified leads</span>
          </div>
          <LeadRows />
        </div>
      </div>
    </div>
  );
}

/** The "Before" picture: a lead sheet full of bounces and a notes file of post ideas. */
function BeforeDesk() {
  return (
    <div className="desk" aria-label="Before Alyzr: a spreadsheet of leads, many bounced, and a notes file of post ideas" role="img">
      <div className="xl">
        <div className="xl__bar">
          <span>{beforeSheet.file}</span>
          <i>File</i>
          <i>Edit</i>
          <i>Data</i>
        </div>
        <div className="xl__fx">
          <b>fx</b>
          {'=IF(D2="Bounced", "find new email", "")'}
        </div>
        <table>
          <thead>
            <tr>
              <th />
              {beforeSheet.columns.map((c) => (
                <th key={c}>{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {beforeSheet.rows.map((row, i) => (
              <tr key={row[0]}>
                <td>{i + 2}</td>
                {row.map((cell, j) => (
                  <td key={j} className={j === 3 ? `st st--${cell === "Bounced" ? "bad" : "meh"}` : undefined}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="note">
        <div className="note__bar">{beforeNotes.file}</div>
        <ul>
          {beforeNotes.lines.map((l) => (
            <li key={l.text} className={l.done ? "done" : undefined}>
              {l.text}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
