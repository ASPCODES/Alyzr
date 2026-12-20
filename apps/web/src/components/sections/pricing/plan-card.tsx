import { Spotlight } from "@alyzr/ui/components/spotlight";
import { ArrowIcon } from "@/components/icons/arrow-icon";
import { formatUsd, type Plan } from "@/data/pricing";
import { AgentGlyph } from "./agent-glyph";

/** One monthly plan: what it is, who it is for, the price, what is included and the fine print. */
export function PlanCard({ plan, index }: { plan: Plan; index: number }) {
  const [currency, amount] = [formatUsd(plan.price).slice(0, 1), formatUsd(plan.price).slice(1)];
  const featured = Boolean(plan.badge);
  return (
    <Spotlight
      as="article"
      className={`plan plan--${plan.agent}${featured ? " plan--featured" : ""}`}
      aria-labelledby={`plan-${plan.id}`}
    >
      <div className="plan__top">
        <AgentGlyph agent={plan.agent} />
        <span className="plan__kicker">
          {String(index + 1).padStart(2, "0")} / {plan.label}
        </span>
        {plan.badge && <span className="plan__badge">{plan.badge}</span>}
      </div>

      <h3 className="plan__name" id={`plan-${plan.id}`}>
        {plan.name}
      </h3>
      <p className="plan__desc">{plan.description}</p>

      <div className="plan__pricing">
        <p className="plan__price">
          <span className="plan__cur">{currency}</span>
          <span className="plan__amount">{amount}</span>
          <span className="plan__per">/month</span>
        </p>
        <p className="plan__annual">or {formatUsd(plan.annual)}/mo billed annually</p>
      </div>

      <p className="plan__best">
        <span className="plan__label">Best for</span>
        {plan.bestFor}
      </p>

      <ul className="plan__list">
        {plan.features.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>

      <p className="plan__note">
        <span className="plan__label">Your time</span>
        {plan.yourTime}
      </p>

      <a className={`btn ${featured ? "btn--primary" : "btn--secondary"} plan__btn`} href={plan.cta.href}>
        {plan.cta.label}
        <ArrowIcon />
      </a>
    </Spotlight>
  );
}
