import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: { default: "TalentSeekr — Discover Top Talent", template: "%s | TalentSeekr" },
  description: "TalentSeekr is the AI recruiting platform that finds, ranks and engages candidates from a single plain-language prompt.",
  icons: { icon: "/brand/icon.svg" },
  openGraph: { title: "TalentSeekr — Discover Top Talent", description: "AI people search for modern recruiting teams.", images: ["/brand/logo-original.jpg"] },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
