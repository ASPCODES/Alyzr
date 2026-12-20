/* "Three steps" section: onboarding accounts and the setup peek. */

/** Accounts connected one after another on the onboarding card. Icons live in the component. */
export const onboardingAccounts = ["instagram", "linkedin", "x"] as const;

export type OnboardingAccount = (typeof onboardingAccounts)[number];

export const peekMenu = ["Voice", "Topics", "Buyers", "Calendar", "Leads"];

/** What the Founder Profile holds after setup. Mock data. */
export const peekInsights = [
  { title: "Tone", note: "Direct, no jargon" },
  { title: "Audience", note: "Early-stage founders" },
  { title: "Off-limits", note: "Competitors, politics" },
];
