import { cn } from "../lib/utils";

/** The Alyzr mark (amber + indigo squares, white overlap). Needs <BrandSprite /> on the page. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg className={cn("logo-mark", className)} aria-hidden="true">
      <use href="#mark" />
    </svg>
  );
}
