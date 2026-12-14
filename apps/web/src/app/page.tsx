import { LogoMark, Wordmark } from "@alyzr/ui/brand";

// Step 1 placeholder: proves fonts, tokens and brand assets load.
// Sections replace this in the next steps.
export default function HomePage() {
  return (
    <main id="top" className="section">
      <div className="wrap">
        <p className="pill-label">
          <LogoMark />
          AI growth team for startups
        </p>
        <h1 style={{ fontSize: "var(--t-h1)" }}>
          <Wordmark /> setup is ready
        </h1>
        <p className="sub">
          Fonts, design tokens, logo and wordmark are loading from <span className="mono">@alyzr/ui</span>.
        </p>
        <div className="btn-row" style={{ marginTop: 24 }}>
          <a className="btn btn--primary" href="#top">
            Primary button
            <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
              <path d="M1 6h8M5 2.5 8.5 6 5 9.5" />
            </svg>
          </a>
          <a className="btn btn--secondary" href="#top">
            Secondary button
          </a>
        </div>
      </div>
    </main>
  );
}
