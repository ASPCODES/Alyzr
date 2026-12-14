/**
 * Inline SVG symbols for the Alyzr mark and the wordmark's signature "z".
 * Render once near the top of <body>; LogoMark and Wordmark reference it with <use>.
 */
export function BrandSprite() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs>
        <symbol id="mark" viewBox="0 0 220 220">
          <rect x="0" y="0" width="155" height="155" rx="45" fill="#FFB020" />
          <rect x="65" y="65" width="155" height="155" rx="45" fill="#6366F1" />
          <path
            className="mark-hole"
            fill="#fff"
            d="M110 65H155V110A45 45 0 0 1 110 155H65V110A45 45 0 0 1 110 65Z"
          />
        </symbol>
        <symbol id="wm-z" viewBox="0 0 56 60">
          <path d="M8 8H48" stroke="#FFB020" strokeWidth="13.5" strokeLinecap="round" fill="none" />
          <path d="M8 52H48" stroke="#6366F1" strokeWidth="13.5" strokeLinecap="round" fill="none" />
          <path d="M45 11 11 49" stroke="#fff" strokeWidth="20.5" strokeLinecap="round" fill="none" />
          <path d="M45 11 11 49" stroke="currentColor" strokeWidth="13" strokeLinecap="round" fill="none" />
        </symbol>
      </defs>
    </svg>
  );
}
