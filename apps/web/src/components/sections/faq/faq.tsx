import { ArrowIcon } from "@/components/icons/arrow-icon";
import { bookCallHref } from "@/data/navigation";
import { FaqList } from "./faq-list";

export function Faq() {
  return (
    <section className="section faq-sec" id="faq" aria-labelledby="faq-h">
      <div className="wrap faq-grid">
        <div className="faq-side">
          <p className="faq-side__kicker">FAQ</p>
          <h2 id="faq-h">Questions founders ask</h2>
          <p className="sub">Anything else, ask us on the call.</p>
          <a className="faq-side__cta" href={bookCallHref}>
            <span>
              <b>Still deciding?</b>
              <small>Book a 30-minute call</small>
            </span>
            <ArrowIcon />
          </a>
        </div>
        <FaqList />
      </div>
    </section>
  );
}
