import { ExploreShelf } from "@/components/ExploreShelf";
import { PageFrame } from "@/components/PageFrame";

export default function ExplorePage() {
  return (
    <PageFrame
      title="Explore"
      lede="What is already real, what is worth reading, and what is still a dream. Health links sit with the rest of the shelf."
    >
      <ExploreShelf />
    </PageFrame>
  );
}
