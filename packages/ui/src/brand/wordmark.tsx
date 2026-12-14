import { cn } from "../lib/utils";

/** "Alyzr" set in Outfit with the signature z. Decorative: pair it with an accessible label. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("wm", className)} aria-hidden="true">
      Aly
      <svg className="wm-z">
        <use href="#wm-z" />
      </svg>
      r
    </span>
  );
}
