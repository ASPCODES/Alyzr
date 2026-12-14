"use client";

import type { ComponentPropsWithoutRef, PointerEvent } from "react";
import { cn } from "../lib/utils";

type Tag = "article" | "div" | "section" | "li";

/**
 * A panel with a soft light that follows the cursor (the `.spot` style).
 * Sets --mx / --my on the element as the pointer moves over it.
 */
export function Spotlight<T extends Tag = "div">({
  as,
  className,
  onPointerMove,
  ...props
}: { as?: T } & ComponentPropsWithoutRef<T>) {
  const Component = (as ?? "div") as React.ElementType;
  const handleMove = (e: PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
    (onPointerMove as ((e: PointerEvent<HTMLElement>) => void) | undefined)?.(e);
  };
  return <Component className={cn("spot", className)} onPointerMove={handleMove} {...props} />;
}
