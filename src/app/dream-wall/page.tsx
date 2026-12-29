import type { Metadata } from "next";
import { DreamWall } from "@/components/DreamWall";
import { PageFrame } from "@/components/PageFrame";
import { DREAM_BANNER } from "@/content/explore";

export const metadata: Metadata = {
  title: "Dream Wall",
  description: DREAM_BANNER,
};

export default function DreamWallPage() {
  return (
    <PageFrame title="Dream Wall" lede={DREAM_BANNER} scene="abundance" wide tone="dream">
      <DreamWall />
    </PageFrame>
  );
}
