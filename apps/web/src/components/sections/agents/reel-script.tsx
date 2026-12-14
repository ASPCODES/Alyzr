"use client";

import { Fragment, useEffect, useState } from "react";
import { reelScripts } from "@/data/agents";
import { useReducedMotion } from "@/hooks/use-media-query";

/** Ticks to hold a finished script before typing the next one (40ms each). */
const HOLD_TICKS = 40;

type Typing = { script: number; chars: number; hold: number; text: string | null };

const nextTick = (t: Typing): Typing => {
  const s = reelScripts[t.script];
  if (t.chars <= s.length) return { ...t, text: s.slice(0, t.chars), chars: t.chars + 1 };
  if (t.hold > HOLD_TICKS) return { ...t, script: (t.script + 1) % reelScripts.length, chars: 0, hold: 0 };
  return { ...t, hold: t.hold + 1 };
};

/** The script for the next reel, typed out a letter at a time with a blinking cursor. */
export function ReelScript() {
  const reduce = useReducedMotion();
  const [typing, setTyping] = useState<Typing>({ script: 0, chars: 0, hold: 0, text: null });

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setTyping(nextTick), 40);
    return () => clearInterval(id);
  }, [reduce]);

  return (
    <div className="script mono" id="script" aria-hidden="true">
      {reduce
        ? reelScripts[0]
        : typing.text !== null && (
            <>
              {typing.text.split("\n").map((line, i) => (
                <Fragment key={i}>
                  {i > 0 && <br />}
                  {line}
                </Fragment>
              ))}
              <span className="cur" />
            </>
          )}
    </div>
  );
}
