import type { Metadata } from "next";
import { PageFrame } from "@/components/PageFrame";
import { CompareFutures } from "@/components/CompareFutures";

export const metadata: Metadata = {
  title: "Compare two futures",
  description: "Put two preset futures side by side and see the score, the cost of basics, and the funding gap.",
};

export default function ComparePage() {
  return (
    <PageFrame title="Compare two futures" lede="Pick two presets. The score, the basics, and the funding gap sit side by side.">
      <CompareFutures />
    </PageFrame>
  );
}
