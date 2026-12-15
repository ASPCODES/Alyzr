import type { Agent } from "@/data/pricing";

/**
 * The two squares of the Alyzr mark, used as a plan icon: the agent a plan runs is filled,
 * the other one is drawn as an outline. Growth fills both.
 */
export function AgentGlyph({ agent }: { agent: Agent }) {
  const amberOn = agent !== "leads";
  const indigoOn = agent !== "content";
  return (
    <svg className={`glyph glyph--${agent}`} viewBox="0 0 24 24" aria-hidden="true">
      <rect
        className="glyph__a"
        x="1"
        y="1"
        width="14"
        height="14"
        rx="4.5"
        fill={amberOn ? "#FFB020" : "none"}
        stroke="#FFB020"
        strokeWidth={amberOn ? 0 : 1.5}
      />
      <rect
        className="glyph__i"
        x="9"
        y="9"
        width="14"
        height="14"
        rx="4.5"
        fill={indigoOn ? "#6366F1" : "none"}
        stroke="#6366F1"
        strokeWidth={indigoOn ? 0 : 1.5}
      />
    </svg>
  );
}
