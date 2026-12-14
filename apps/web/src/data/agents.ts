/* Copy and mock data for the two agent sections (content and leads). */

export type AgentStep = { title: string; text: string };

/* ---------- Content agent ---------- */

export const clipPlatforms = ["Reels", "TikTok", "Shorts", "LinkedIn", "X"];

/** Hues for the clip wall's abstract thumbnails, picked by tile index. */
export const clipHues = [38, 232, 330, 160, 20, 250, 200, 280];

export const CLIP_TILE_COUNT = 12;

export const breakdownSpecs = [
  { term: "Hook", detail: "A contrarian claim in the first two seconds" },
  { term: "Format", detail: "Talking head, three cuts, bold captions" },
  { term: "Length", detail: "0:23, loop at the end" },
];

/** Scripts typed out in the breakdown card, one line per beat. */
export const reelScripts = [
  "0:00  “Most startups hire SDRs too early.”\n0:03  Cut to your dashboard, leads arriving\n0:09  “Here is what we did instead.”",
  "0:00  “Our biggest customer left us.”\n0:02  Founder to camera, one take\n0:08  “It was the best thing that happened.”",
];

export const contentSteps: AgentStep[] = [
  {
    title: "Finds what spreads",
    text: "Watches TikTok, Reels, Shorts, LinkedIn and X for posts that beat their account’s usual reach.",
  },
  { title: "Rewrites it for you", text: "Keeps the hook pattern, swaps in your product, your story and your voice." },
  { title: "Ships the finished reel", text: "Edited, captioned and sized for each platform, ready for your approval." },
];

/* ---------- Leads agent ---------- */

export const leadChecks = [
  "Watched 3 of your reels, commented on one",
  "Works there: found on the company’s team page",
  "Email pattern matched, mailbox answers",
  "Fits your buyer: role, size, stage",
];

/** The funnel on the left of the flow panel. */
export const leadSources = [
  { count: "12,480", label: "Viewers" },
  { count: "1,906", label: "Engaged" },
  { count: "611", label: "Match your buyer" },
];

/** Verified leads shown before the counter starts ticking up. */
export const VERIFIED_START = 184;

export const leadsSteps: AgentStep[] = [
  { title: "Reads the audience", text: "Likes, comments, saves and profile visits on your content become buying signals." },
  {
    title: "Verifies every person",
    text: "Role, company and inbox are checked before a lead reaches you. Guesses are dropped.",
  },
  { title: "Starts the conversation", text: "Writes a first message from what they watched, sent only after you approve it." },
];
