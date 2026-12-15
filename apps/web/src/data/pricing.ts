/*
  Alyzr plans and prices. Edit copy and numbers here; the pricing section renders from this file.
  Rules for this copy: keep the exact prices, promise no meetings or refunds, add no claims or numbers
  that are not in the brief, and do not mention 3-month plans, upfront discounts or setup fees beyond "no setup fee".
*/

export type Agent = "content" | "leads" | "both";

export type Plan = {
  id: string;
  name: string;
  /** USD per month, shown exactly as written. */
  price: number;
  agent: Agent;
  description: string;
  bestFor: string;
  features: string[];
  note: string;
  badge?: string;
  cta: { label: string; href: string };
};

export const pricingTerms = ["Monthly billing", "No setup fee", "No long contract"];

export const plans: Plan[] = [
  {
    id: "content",
    name: "Content",
    price: 1290,
    agent: "content",
    description: "The content agent turns market trends into posts.",
    bestFor: "Founders with a product but no audience yet.",
    features: [
      "Weekly report on what the market is talking about",
      "12 short videos (you record from our scripts)",
      "12 founder posts for LinkedIn and X",
      "8 carousels",
      "2 SEO blog posts",
      "Human editor checks every piece",
      "Monthly performance report",
    ],
    note: "Results build over 60 to 90 days.",
    cta: { label: "Start with Content", href: "#book" },
  },
  {
    id: "growth",
    name: "Growth",
    price: 2490,
    agent: "both",
    badge: "Best value",
    description: "Both agents working together: content gets you noticed, outreach turns it into meetings.",
    bestFor: "Founders who want one team for attention and sales.",
    features: [
      "Everything in Content and Leads",
      "People who engage with your posts become your warmest leads",
      "Outreach that links to the post they saw",
      "Your own growth operator",
      "One combined weekly report",
    ],
    note: "Saves $290/month vs. buying both.",
    cta: { label: "Start with Growth", href: "#book" },
  },
  {
    id: "leads",
    name: "Leads",
    price: 1490,
    agent: "leads",
    description: "The leads agent finds and verifies buyers, runs outreach and books meetings.",
    bestFor: "Founders still doing all the sales themselves.",
    features: [
      "300 verified leads a month, each with a “why now” reason",
      "Decision-maker name and checked email",
      "3-step personalised emails from warmed-up domains",
      "Replies handled, meetings booked on your calendar",
      "Short brief before every call",
      "Weekly pipeline report",
    ],
    note: "Bounced leads are replaced free.",
    cta: { label: "Start with Leads", href: "#book" },
  },
];

/** One-time 30-day pilot for new clients. */
export const pilot = {
  price: 749,
  days: 30,
  timeline: [
    { when: "Week 1", what: "Setup" },
    { when: "Week 2", what: "Content starts" },
    { when: "Week 3", what: "Outreach starts" },
    { when: "Day 30", what: "Results report and a call on next steps" },
  ],
  terms: ["Targets are agreed in writing before day 1", "No setup fee"],
  tracks: {
    content: [
      "3 weekly trend briefs",
      "4 short videos",
      "4 founder posts",
      "2 carousels",
      "1 SEO blog post",
      "Human editor check",
    ],
    leads: [
      "100 verified leads with “why now” reasons",
      "1 outreach campaign (3-step email)",
      "Replies handled and meetings booked",
      "Brief before every call",
    ],
  },
  shared: ["Shared Slack channel", "One growth operator", "You approve everything before it goes out"],
  cta: { label: "Start a pilot", href: "#book" },
};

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
