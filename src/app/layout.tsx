import type { Metadata } from "next";
import type { ReactNode } from "react";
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
    images: ["/og-abundance.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Abundance Simulator",
    description,
    images: ["/og-abundance.jpg"],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta property="og:image" content="/og-abundance.jpg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="A sunlit abundant city" />
        <meta name="twitter:image" content="/og-abundance.jpg" />
      </head>
      <body>{children}</body>
    </html>
  );
}
