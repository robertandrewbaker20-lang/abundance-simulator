import type { Metadata } from "next";
import { DreamWall } from "@/components/DreamWall";
import { PageFrame } from "@/components/PageFrame";

export const metadata: Metadata = {
  title: "Dream Wall",
  description: "Family hopes for the next 10 to 20 years, each with what has to break first. Speculation, labeled as speculation.",
};

export default function DreamWallPage() {
  return (
    <PageFrame
      title="Dream Wall"
      lede="Family hopes for the next 10 to 20 years. Each card names the dream, then what has to break first."
      scene="abundance"
      wide
      tone="dream"
    >
      <DreamWall />
    </PageFrame>
  );
}
