import { LogoMark } from "@alyzr/ui/brand";
import { Spotlight } from "@alyzr/ui/components/spotlight";
import { ArrowIcon } from "@/components/icons/arrow-icon";
import { bookCallHref } from "@/data/navigation";
import { peekInsights, peekMenu } from "@/data/start";
import { OnboardingCard } from "./onboarding-card";

/** Small window showing the Founder Profile Alyzr builds during setup. */
function SetupPeek() {
  return (
    <div className="peek" aria-hidden="true">
      <div className="peek__side">
        <span className="peek__brand">
          <LogoMark />
          Your startup
        </span>
        {peekMenu.map((item, i) => (
          <i key={item} className={i === 0 ? "on" : undefined}>
            {item}
          </i>
        ))}
      </div>
      <div className="peek__main">
        <p className="peek__title">
          Founder Profile <span>From your voice notes</span>
        </p>
        <svg className="peek__chart" viewBox="0 0 300 120" preserveAspectRatio="none">
          <path className="grid" d="M0 30H300M0 60H300M0 90H300" />
          <path className="ln ln--a" d="M0 100 C40 96 60 80 90 84 S140 50 170 56 S230 20 300 12" />
          <path className="ln ln--i" d="M0 110 C50 108 80 100 120 96 S200 80 240 70 S280 58 300 52" />
        </svg>
        <ul className="peek__list">
          {peekInsights.map((p) => (
            <li key={p.title}>
              <b>{p.title}</b>
              <span>{p.note}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Book a call, Alyzr sets up, then approve reels and meet buyers. */
export function ThreeSteps() {
  return (
    <section className="section" id="start" aria-labelledby="start-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="start-h">Three steps to a growth team you never hired.</h2>
        </div>
        <div className="stepx">
          <Spotlight as="article" className="panel card stepx__card">
            <span className="stepx__n stepx__n--a">1</span>
            <h3>Book a call</h3>
            <p>We learn your product, your buyer and your voice, then connect the accounts you post from.</p>
            <OnboardingCard />
            <a className="btn btn--primary stepx__btn" href={bookCallHref}>
              Book a call
              <ArrowIcon />
            </a>
          </Spotlight>
          <Spotlight as="article" className="panel card stepx__card stepx__card--peek">
            <span className="stepx__n stepx__n--i">2</span>
            <h3>Alyzr sets up your team</h3>
            <p>
              The Social agent learns your voice, your topics and your audience. The leads agent learns exactly who your buyer is.
            </p>
            <SetupPeek />
          </Spotlight>
          <Spotlight as="article" className="panel card stepx__card">
            <span className="stepx__n stepx__n--g">3</span>
            <h3>
              Approve reels, meet buyers <span className="muted">(the fun part)</span>
            </h3>
            <p>Reels go out only after your yes. Verified leads arrive every week with what they watched and why they fit.</p>
            <p className="stepx__big">0</p>
            <p className="stepx__under">people to hire</p>
            <a className="btn btn--primary stepx__btn" href="#pricing">
              See pricing
              <ArrowIcon />
            </a>
          </Spotlight>
        </div>
      </div>
    </section>
  );
}
