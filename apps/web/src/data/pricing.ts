/*
  Alyzr plans and prices. Edit copy and numbers here; the pricing section renders from this file.
  Rules for this copy: keep the exact prices, show annual prepay only as a per-month line (no yearly totals),
  promise no refunds, and add no claims or numbers that are not in the brief.
*/

export type Agent = "social" | "leads" | "both";

export type Plan = {
  id: string;
  name: string;
  /** USD per month, billed monthly. */
  price: number;
  /** USD per month with annual prepay. Shown as a secondary line only. */
  annual: number;
  agent: Agent;
  /** Who is on the account, e.g. "AI + Social Strategist". */
  label: string;
  /** Who does the work. */
  description: string;
  bestFor: string;
  features: string[];
  /** Time the founder spends each week. */
  yourTime: string;
  badge?: string;
  cta: { label: string; href: string };
};

export const pricingTerms = ["Monthly billing", "No setup fee", "No long contract"];

export const plans: Plan[] = [
  {
    id: "social",
    name: "Social",
    price: 990,
    annual: 690,
    agent: "social",
    label: "AI + Social Strategist",
    description:
      "AI drafts the content, and a Social Strategist checks voice, facts and brand risk on every piece.",
    bestFor: "Founders who want to build an audience.",
    features: [
      "Twitter/X, LinkedIn and Instagram, all three platforms",
      "12 LinkedIn posts",
      "16 X posts and 4 threads",
      "4 carousels",
      "4 reels (you record from our scripts, we edit)",
      "Weekly 5-minute voice-note intake",
      "Weekly engagement list: which founders, investors and customers to comment on, with comment drafts",
      "Content calendar, scheduled after your approval",
      "Monthly performance report: reach, followers, inbound DMs, top posts",
    ],
    yourTime: "About 30 minutes a week",
    cta: { label: "Start with Social", href: "#book" },
  },
  {
    id: "leads",
    name: "Leads",
    price: 1290,
    annual: 900,
    agent: "leads",
    label: "AI + Outbound Specialist",
    description:
      "AI finds and verifies prospects, and an Outbound Specialist handles targeting, outreach quality and replies.",
    bestFor: "Founders still doing all the sales themselves.",
    features: [
      "300 verified leads, each with a “why now” reason",
      "Decision-maker name, role, company and checked email",
      "3-step personalised outreach (email and LinkedIn) from warmed-up domains",
      "Replies handled, interested leads forwarded to you",
      "Meetings booked on your calendar",
      "Short brief before every call",
      "Weekly pipeline report",
      "Bounced or wrong leads replaced free",
    ],
    yourTime: "About 30 minutes a week",
    cta: { label: "Start with Leads", href: "#book" },
  },
  {
    id: "growth",
    name: "Growth",
    price: 1990,
    annual: 1390,
    agent: "both",
    badge: "Best value",
    label: "AI + Dedicated Growth Operator",
    description: "A dedicated Growth Operator runs your account and coordinates both agents.",
    bestFor: "Founders who want one team for attention and sales.",
    features: [
      "Everything in Social and Leads",
      "8 reels (instead of 4)",
      "Daily engagement: comments, replies and DMs handled after your approval",
      "People who engage with your content become warm leads in your pipeline",
      "Outreach that references the post they saw",
      "Direct Slack or WhatsApp access to your operator",
      "Weekly 20-minute strategy call",
      "One combined weekly report covering content, engagement, leads and meetings",
    ],
    yourTime: "About 30 to 45 minutes a week",
    cta: { label: "Start with Growth", href: "#book" },
  },
];

/** Short points under the plan cards, styled like the terms row in the head. */
export const assurances = [
  "Cancel anytime",
  "No setup fee, no long contract",
  "You approve everything before it goes out",
  "You own your accounts, domains and lead lists",
  "Bounced leads replaced free",
  "Save 30% with annual prepay",
];

/** The line under the points, linking to the booking section. */
export const planHelp = {
  text: "Not sure which plan fits?",
  link: { label: "Book a free 30-minute call and we will recommend one.", href: "#book" },
};

/** Small block under the plans. `price` is omitted where the brief gives none. */
export const addOns = [
  { name: "Extra reel", price: "$75 each" },
  { name: "Extra platform (for example YouTube Shorts)", price: "$250/month" },
  { name: "More leads", price: "Add-on per 100 leads" },
  { name: "Per-meeting bonus", price: "Available on custom plans" },
];

export const customPlan = {
  title: "Need more? Let’s build your plan",
  options: ["More leads or videos", "More platforms or regions", "Several brands", "Per-meeting bonus above a target"],
  cta: { label: "Talk to us", href: "#book" },
};

export const pricingFacts = [
  {
    title: "What happens in week 1",
    text: "We study your product, define your ideal customer and set up your email domains. All included.",
  },
  {
    title: "Who owns the work",
    text: "You own every account, domain and lead list. Nothing is posted or sent without your approval.",
  },
  {
    title: "Why not just hire",
    text: "A first growth hire costs a full salary and months to ramp up. We start within a week.",
  },
];

export const formatUsd = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);
