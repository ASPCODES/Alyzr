/* Copy and mock data for the two agent sections (social and leads). */

export type AgentStep = { title: string; text: string };

/* ---------- Social agent ---------- */

export const socialSteps: AgentStep[] = [
  {
    title: "Learns your voice",
    text: "We capture your story, tone, goals and audience into a Founder Profile, including topics you never want to touch. Every draft sounds like you, not like generic AI.",
  },
  {
    title: "Turns your week into content",
    text: "Your weekly voice note becomes post ideas, then platform-specific content: X threads, LinkedIn stories and carousels, Instagram reels and captions. It also spots trending topics so you join conversations at the right time.",
  },
  {
    title: "Grows your reach",
    text: "It drafts thoughtful comments on posts by founders, investors and customers you want to reach, suggests replies to your comments and DMs, and reports monthly on reach, followers, inbound DMs and what worked.",
  },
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
