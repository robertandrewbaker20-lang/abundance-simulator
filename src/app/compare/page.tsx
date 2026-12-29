import type { Metadata } from "next";
import { PageFrame } from "@/components/PageFrame";
import { CompareFutures } from "@/components/CompareFutures";

export const metadata: Metadata = {
  title: "Compare two futures",
  description: "Put two futures side by side, including the one you just built, and see each city, score, and funding gap.",
};

export default function ComparePage() {
  return (
    <PageFrame
      title="Compare two futures"
      lede="Pick two futures, including the one you just built. Each side shows its city, score, and funding gap."
      scene="abundance"
      wide
    >
      <CompareFutures />
    </PageFrame>
  );
}
