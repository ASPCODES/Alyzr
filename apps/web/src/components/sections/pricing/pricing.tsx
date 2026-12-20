import { LogoMark } from "@alyzr/ui/brand";
import { ArrowIcon } from "@/components/icons/arrow-icon";
import { addOns, assurances, customPlan, planHelp, plans, pricingFacts, pricingTerms } from "@/data/pricing";
import { PlanCard } from "./plan-card";

/** Three monthly plans, reassurance points and a call link, add-ons, a custom-plan bar and three short answers. */
export function Pricing() {
  return (
    <section className="section pricing" id="pricing" aria-labelledby="pricing-h">
      <div className="wrap">
        <div className="pricing__head">
          <div>
            <p className="pill-label">
              <LogoMark />
              Pricing
            </p>
            <h2 id="pricing-h">
              Pick an agent. <span className="muted">Or run both.</span>
            </h2>
          </div>
          <div className="pricing__intro">
            <p className="sub">
              Two AI agents and a human operator. You spend about 30 minutes a week approving their work.
            </p>
            <ul className="pricing__terms">
              {pricingTerms.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="plans">
          {plans.map((plan, i) => (
            <PlanCard key={plan.id} plan={plan} index={i} />
          ))}
        </div>

        <ul className="pricing__terms plans__assure" aria-label="What every plan includes">
          {assurances.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>

        <p className="plans__help">
          {planHelp.text} <a href={planHelp.link.href}>{planHelp.link.label}</a>
        </p>

        <div className="addons" aria-labelledby="addons-h">
          <h3 id="addons-h">Add-ons</h3>
          <ul>
            {addOns.map((a) => (
              <li key={a.name}>
                <span>{a.name}</span>
                <b>{a.price}</b>
              </li>
            ))}
          </ul>
        </div>

        <div className="custom-plan">
          <h3>{customPlan.title}</h3>
          <ul>
            {customPlan.options.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
          <a className="btn btn--secondary" href={customPlan.cta.href}>
            {customPlan.cta.label}
            <ArrowIcon />
          </a>
        </div>

        <div className="pricing__facts">
          {pricingFacts.map((f, i) => (
            <div key={f.title} className="fact">
              <span className="fact__n">{String(i + 1).padStart(2, "0")}</span>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
