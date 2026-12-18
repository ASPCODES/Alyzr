/* Mock data for the hero's product windows. Not real people or accounts. */

export const trendGradients = [
  "linear-gradient(160deg,#ffb020,#ff6a3d)",
  "linear-gradient(160deg,#6366f1,#22d3ee)",
  "linear-gradient(160deg,#f472b6,#6366f1)",
  "linear-gradient(160deg,#34d399,#0ea5e9)",
  "linear-gradient(160deg,#ffcf70,#f97316)",
  "linear-gradient(160deg,#818cf8,#312e81)",
];

export const trends = [
  { hook: "“Stop hiring SDRs before $1M ARR”", meta: "Reels · 2d", views: 1840000 },
  { hook: "We lost our biggest customer. Here’s why", meta: "TikTok · 1d", views: 962000 },
  { hook: "Our pricing page, before and after", meta: "LinkedIn · 3d", views: 418000 },
  { hook: "3 tools I’d cancel today", meta: "Shorts · 9h", views: 271000 },
];

/** Reel captions, shown word by word. Words at index 2 and the last word are highlighted. */
export const reelCaptions = [
  ["Stop", "hiring", "SDRs", "before", "your", "content", "works"],
  ["Your", "buyers", "are", "already", "watching", "you"],
  ["We", "got", "184", "leads", "from", "one", "reel"],
];

/** [initials, role, company, signal] */
export const leadPeople: [string, string, string, string][] = [
  ["RK", "Head of Growth", "Series A fintech", "Watched 3 reels"],
  ["MA", "Founder", "Seed devtools", "Commented “pricing?”"],
  ["JL", "VP Sales", "Logistics SaaS", "Saved 2 reels"],
  ["SO", "COO", "Healthtech, 60 people", "Visited your profile"],
  ["DN", "Marketing lead", "D2C brand", "Shared a reel"],
  ["TB", "CEO", "HR tech, Series B", "Watched to the end twice"],
];

export const calendarRows = [
  { channel: "Reels", events: [{ label: "Pricing teardown", tone: "a", cols: "2/4" }, { label: "Founder Q&A", tone: "i", cols: "5/7" }] },
  { channel: "LinkedIn", events: [{ label: "Hiring mistakes", tone: "i", cols: "3/5" }] },
  { channel: "Shorts", events: [{ label: "Hook test", tone: "a", cols: "2/3" }, { label: "Launch week diary", tone: "a", cols: "4/6", live: true }] },
  { channel: "X", events: [{ label: "Thread", tone: "i", cols: "6/7" }] },
] as const;

export const inboxRows = [
  { initials: "RK", role: "Head of Growth", company: "Series A fintech" },
  { initials: "MA", role: "Founder", company: "Seed devtools", on: true },
  { initials: "JL", role: "VP Sales", company: "Logistics SaaS" },
  { initials: "SO", role: "COO", company: "Healthtech" },
  { initials: "DN", role: "Marketing lead", company: "D2C brand" },
];

/** "Before" side of the hero landing: the lead sheet and notes a founder keeps by hand. Mock data. */
export const beforeSheet = {
  file: "leads_final_v3.csv",
  columns: ["Name", "Company", "Email", "Status"],
  rows: [
    ["R. Kapoor", "Fintech, Series A", "r.kapoor@…", "Bounced"],
    ["M. Alvarez", "Devtools, seed", "info@…", "No reply"],
    ["J. Lin", "Logistics SaaS", "jlin@…", "Bounced"],
    ["S. Okafor", "Healthtech", "contact@…", "Wrong person"],
    ["D. Novak", "D2C brand", "d.novak@…", "No reply"],
    ["T. Brooks", "HR tech", "tb@…", "Bounced"],
    ["A. Rossi", "?", "", "?"],
  ],
} as const;

export const beforeNotes = {
  file: "post-ideas.txt",
  lines: [
    { text: "what is trending this week??", done: false },
    { text: "pricing reel (film tues)", done: true },
    { text: "find an editor", done: false },
    { text: "buy a new lead list", done: false },
  ],
} as const;
