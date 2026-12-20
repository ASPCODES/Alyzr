/* Swimlane chart data: how a startup gets customers today, and how it runs with Alyzr. */

export type FlowMode = "today" | "alyzr";

/** Lanes under the top bar, in order. Node lane numbers index into this list. */
export const flowLanes = ["Founder", "Content", "Audience", "Sales"];

/** What the top lane is called in each mode. */
export const topLaneLabel: Record<FlowMode, string> = { today: "Your tools", alyzr: "Alyzr" };

/** The steps Alyzr runs on its own, shown as one bar across the top lane. [title, detail] */
export const alyzrSegments: [string, string][] = [
  ["Voice note", "Your 5-minute update"],
  ["Script", "In your voice"],
  ["Edit", "Cut and captioned"],
  ["Publish", "When buyers are online"],
  ["Audience", "Who watched what"],
  ["Verify", "Role, company, inbox"],
  ["Outreach", "From what they watched"],
];

/** A step people still do. x is the centre, as a percent of the chart width. */
export type FlowNode = { lane: number; x: number; label: string; segment?: number };

export const flowModes: Record<FlowMode, { steps: number; outcome: string; nodes: FlowNode[] }> = {
  today: {
    steps: 8,
    outcome: "Leads who never saw you",
    nodes: [
      { lane: 0, x: 6, label: "Guesses what to post" },
      { lane: 1, x: 18.5, label: "Writes a script" },
      { lane: 1, x: 31, label: "Films and edits" },
      { lane: 2, x: 43.5, label: "Scrolls past" },
      { lane: 3, x: 56, label: "Buys a lead list" },
      { lane: 3, x: 68.5, label: "Cleans it by hand" },
      { lane: 2, x: 81, label: "Cold email bounces" },
      { lane: 0, x: 94, label: "Starts over" },
    ],
  },
  alyzr: {
    steps: 4,
    outcome: "Leads who already watched you",
    nodes: [
      { lane: 0, x: 21.4, label: "Approves the week’s reels", segment: 1 },
      { lane: 2, x: 50, label: "Watches, comments, saves", segment: 3 },
      { lane: 3, x: 78.6, label: "Gets a verified lead", segment: 5 },
      { lane: 0, x: 92.9, label: "Takes the call", segment: 6 },
    ],
  },
};
