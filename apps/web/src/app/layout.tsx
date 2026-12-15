import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Manrope, Outfit } from "next/font/google";
import { BrandSprite } from "@alyzr/ui/brand";
import "./globals.css";

// adjustFontFallback is off so characters outside the font (→, ✓) fall back to the
// same system fonts as the original design, instead of a generated fallback face.
const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
  adjustFontFallback: false,
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-outfit",
  display: "swap",
  adjustFontFallback: false,
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
  adjustFontFallback: false,
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Alyzr: AI Growth team for startups",
  description:
    "Two AI agents for founders: one turns what is trending in your niche into reels, the other finds verified buyers among the people watching them.",
  openGraph: {
    title: "Alyzr: AI growth team for startups",
    description:
      "A content agent that makes reels from what is trending, and a leads agent that turns viewers into verified customers.",
    type: "website",
    images: ["/brand/icon.png"],
  },
  twitter: {
    card: "summary_large_image",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#fbfbf9",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${manrope.variable} ${outfit.variable} ${jetbrainsMono.variable}`}>
      <body>
        <BrandSprite />
        {children}
      </body>
    </html>
  );
}
