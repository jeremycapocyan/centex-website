import type { Metadata } from "next";
import { Header } from "@/components/header";
import { GuidedAssistant } from "@/components/guided-assistant";
import "@/components/guided-assistant.css";
import { Footer } from "@/components/footer";
import "./globals.css";
import "./blog.css";
import "./modern.css";
import { SiteMotion } from "@/components/site-motion";
import { siteUrl } from "@/lib/site";
import { Analytics } from "@vercel/analytics/next";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Centex Insurance Solutions | Local People. Texas-Wide Protection.", template: "%s | Centex Insurance Solutions" },
  description: "Independent insurance advice from Round Rock, Texas. Explore auto, home, business, renters, life, commercial auto/vehicle, and umbrella insurance with Centex Insurance Solutions.",
  applicationName: "Centex Insurance Solutions",
  verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
  robots: process.env.VERCEL_ENV === "preview" ? { index: false, follow: false } : undefined,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body><Header /><main id="main">{children}</main><Footer /><SiteMotion /><GuidedAssistant /><Analytics /></body></html>;
}
