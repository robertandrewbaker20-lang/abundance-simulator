import { Suspense } from "react";
import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { Simulator } from "@/components/Simulator";
import { latestWhatsNew } from "@/lib/whatsNew";

export const metadata: Metadata = {
  title: "Abundance Simulator",
  description:
    "Make seven choices about energy, robots, housing, health, and who shares the gains. An illustration model, not a forecast.",
};

export default function Page() {
  const latest = latestWhatsNew();
  const latestPost = latest ? { title: latest.title, slug: latest.slug } : null;
  return (
    <Suspense fallback={<Hero latestPost={latestPost} />}>
      <Simulator latestPost={latestPost} />
    </Suspense>
  );
}
