/* Mock content for the three product windows in the closing band. */

/** Content board columns. `thumb` picks one of the t1–t6 thumbnail colours; `moving` is the card being dragged. */
export const boardColumns = [
  {
    title: "Ideas",
    count: 6,
    cards: [
      { thumb: 1, title: "Pricing teardown" },
      { thumb: 2, title: "Hiring mistakes" },
      { thumb: 3, title: "Launch week diary" },
    ],
  },
  {
    title: "Editing",
    count: 3,
    cards: [
      { thumb: 4, title: "Why we cut a feature", moving: true },
      { thumb: 5, title: "Founder Q&A" },
    ],
  },
  {
    title: "Ready",
    count: 4,
    cards: [
      { thumb: 6, title: "Our first 100 users" },
      { thumb: 1, title: "Cold email is dead" },
    ],
  },
];

/** [initials, role, company]. The second row is the one being hovered. */
export const verifiedInbox: [string, string, string][] = [
  ["RK", "Head of Growth", "Series A fintech"],
  ["MA", "Founder", "Seed devtools"],
  ["JL", "VP Sales", "Logistics SaaS"],
  ["SO", "COO", "Healthtech"],
  ["TB", "CEO", "HR tech"],
];

/** Editor timeline: relative widths of the clips and caption blocks. */
export const videoClips = [
  { tone: "a", flex: 2 },
  { tone: "b", flex: 3 },
  { tone: "c", flex: 1.5 },
  { tone: "d", flex: 2 },
];
export const captionBlocks = [1, 2, 1.2, 2.2, 1];

/**
 * Hook styles the cursor clicks through in the reel editor. In `line`, odd-indexed parts are highlighted.
 * `clips` are the video clip widths for that cut.
 */
export const hookStyles = [
  { label: "Contrarian", line: ["Our pricing ", "changed", ". Here is ", "why", "."], clips: [2, 3, 1.4, 2.4] },
  { label: "Story", line: ["We almost ", "quit", " in month three. Then ", "this", "."], clips: [3, 1.4, 2.4, 2] },
  { label: "Question", line: ["Would you ", "pay", " for this? We ", "asked", "."], clips: [1.4, 2.4, 2, 3] },
];
