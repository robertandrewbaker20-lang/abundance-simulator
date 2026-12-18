import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource/cinzel/600.css";
import "@fontsource/cinzel/700.css";
import "@fontsource/source-sans-3/400.css";
import "@fontsource/source-sans-3/600.css";
import "@fontsource/source-sans-3/700.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Abundance Simulator",
  description:
    "An optimistic, honest illustration of a future with abundant AI, solar, batteries, autonomous vehicles, robots, and orbital data centers. Not a forecast.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
