import { LogoMark, Wordmark } from "@alyzr/ui/brand";
import { ArrowIcon } from "@/components/icons/arrow-icon";
import { footerLinks, growthCallMailto } from "@/data/navigation";
import { LiquidHeading } from "./footer/liquid-heading";
import { ProductFan } from "./footer/product-fan";

/** Closing call to action (the #book target) and the footer bar. */
export function SiteFooter() {
  return (
    <footer className="closing" id="book" aria-labelledby="close-h">
      <div className="wrap">
        <div className="close-band">
          <LiquidHeading id="close-h">Content that turns into customers.</LiquidHeading>
          <p className="sub">
            Book a 30-minute call. We will look at your audience and your buyers, and show you how both agents would work for you.
          </p>
          <a className="btn btn--primary btn--xl" href={growthCallMailto}>
            Book a growth call
            <ArrowIcon />
          </a>
          <ProductFan />
        </div>
        <div className="footbar">
          <a className="nav__logo" href="#top" aria-label="Alyzr home">
            <LogoMark />
            <Wordmark />
          </a>
          <nav className="footbar__links" aria-label="Footer">
            {footerLinks.map((l) => (
              <a key={l.label} href={l.href}>
                {l.label}
              </a>
            ))}
          </nav>
          <p className="footbar__copy">© 2026 Alyzr</p>
        </div>
      </div>
    </footer>
  );
}
