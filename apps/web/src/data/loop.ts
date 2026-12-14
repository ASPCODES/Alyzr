/* The two-agent loop: three steps per agent, run in order 1 to 6 and back to 1. */

export type LoopStep = {
  step: number;
  /** a = content agent (amber), i = leads agent (indigo) */
  lane: "a" | "i";
  /** Grid column inside the lane. The leads lane runs right to left. */
  column: number;
  title: string;
  detail: string;
  /** Live status shown once the step has run. */
  live: string;
};

export const loopSteps: LoopStep[] = [
  { step: 1, lane: "a", column: 1, title: "Scan trends", detail: "Reddit, X, YouTube, news", live: "Rising: “Stop hiring SDRs” · 1.9M views" },
  { step: 2, lane: "a", column: 2, title: "Publish content", detail: "Reels, posts, carousels", live: "Reel 07 approved · goes out Tue 9:00" },
  { step: 3, lane: "a", column: 3, title: "Audience engages", detail: "Likes, comments, DMs", live: "Head of Growth commented “pricing?”" },
  { step: 4, lane: "i", column: 3, title: "Capture and verify", detail: "Engagers become leads", live: "Role, company and work email ✓" },
  { step: 5, lane: "i", column: 2, title: "Reach out", detail: "Outreach cites the post", live: "“Saw your question on Reel 07…”" },
  { step: 6, lane: "i", column: 1, title: "Book meetings", detail: "On the founder’s calendar", live: "Thu 3:30 · intro call booked" },
];

export const loopLanes = {
  a: "Agent 1 · Trend to content",
  i: "Agent 2 · Verified leads",
};

/** How long a step stays lit, and how long the token takes to reach the next one. */
export const LOOP_DWELL_MS = 2200;
export const LOOP_TRAVEL_MS = 900;
