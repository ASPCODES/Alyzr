import type { AgentStep } from "@/data/agents";

/** Numbered 01 / 02 / 03 list under each agent's card. */
export function AgentSteps({ steps }: { steps: AgentStep[] }) {
  return (
    <ol className="steps">
      {steps.map((s, i) => (
        <li key={s.title}>
          <span className="num mono">{String(i + 1).padStart(2, "0")}</span>
          <div>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Small coloured square before "Agent 01 · Content". */
export function AgentPip({ color }: { color: string }) {
  return (
    <svg className="pip" viewBox="0 0 10 10" aria-hidden="true">
      <rect width="10" height="10" rx="3" fill={color} />
    </svg>
  );
}
