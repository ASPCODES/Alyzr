/** Header links, in order. Each href points at a section id on the home page. */
export const navLinks = [
  { href: "#content", label: "Content" },
  { href: "#leads", label: "Leads" },
  { href: "#start", label: "Process" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "Questions" },
] as const;

export const bookCallHref = "#book";

/** Placeholder inbox until the real address is decided. */
export const contactEmail = "hello@alyzr.example";
export const growthCallMailto = `mailto:${contactEmail}?subject=Growth%20call`;

/** Footer links, in order. */
export const footerLinks = [
  { href: growthCallMailto, label: "Book a call" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "Questions" },
  { href: `mailto:${contactEmail}`, label: "Email us" },
] as const;
