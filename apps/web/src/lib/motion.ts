/** True when the visitor asked the OS for less motion. Read once, on the client. */
export function prefersReducedMotion() {
  return typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Run fn now, then every ms unless motion is reduced. Returns a cleanup. */
export function every(ms: number, fn: () => void) {
  fn();
  if (prefersReducedMotion()) return () => {};
  const id = setInterval(fn, ms);
  return () => clearInterval(id);
}
