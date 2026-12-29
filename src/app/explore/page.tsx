import type { Metadata } from "next";
import { DreamWallRedirect } from "@/components/DreamWallRedirect";
import { ExploreShelf } from "@/components/ExploreShelf";
import { PageFrame } from "@/components/PageFrame";

export const metadata: Metadata = {
  title: "Explore",
  description: "What exists today, what to read next, and what is still a hope. Every card is labeled so you can tell which is which.",
};

export default function ExplorePage() {
  return (
    <PageFrame
      title="Explore"
      lede="What exists today, what to read next, and what is still a hope. Every card is labeled so you can tell which is which."
      scene="abundance"
      wide
    >
      <DreamWallRedirect />
      <ExploreShelf />
    </PageFrame>
  );
}
