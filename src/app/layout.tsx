import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ChallengeRoot } from "@/components/ChallengeRoot";
import "@fontsource/space-grotesk/latin-600.css";
import "@fontsource/plus-jakarta-sans/latin-400.css";
import "@fontsource/plus-jakarta-sans/latin-600.css";
import "@fontsource/plus-jakarta-sans/latin-700.css";
import "./globals.css";

const description =
  "An optimistic, honest illustration of a future with abundant AI, solar, batteries, autonomous vehicles, robots, and orbital data centers. Not a forecast.";

export const metadata: Metadata = {
  metadataBase: new URL("https://abundance-simulator.vercel.app"),
  title: {
    default: "Abundance Simulator",
    template: "%s · Abundance Simulator",
  },
  description,
  openGraph: {
    title: "Abundance Simulator",
    description,
    images: [{ url: "/og-abundance.jpg", width: 1200, height: 630, alt: "A sunlit abundant city" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Abundance Simulator",
    description,
    images: [{ url: "/og-abundance.jpg", width: 1200, height: 630, alt: "A sunlit abundant city" }],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ChallengeRoot>{children}</ChallengeRoot>
      </body>
    </html>
  );
}
