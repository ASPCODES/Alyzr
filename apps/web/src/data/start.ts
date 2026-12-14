/* "Three steps" section: onboarding accounts and the setup peek. */

/** Accounts connected one after another on the onboarding card. Icons live in the component. */
export const onboardingAccounts = ["instagram", "linkedin", "x", "youtube", "tiktok"] as const;

export type OnboardingAccount = (typeof onboardingAccounts)[number];

export const peekMenu = ["Niche", "Hooks", "Buyers", "Calendar", "Leads"];

export const peekInsights = [
  { title: "Contrarian claim", note: "Hook · rising" },
  { title: "Founder to camera", note: "Format · top" },
  { title: "Pricing posts", note: "Topic · rising" },
];
