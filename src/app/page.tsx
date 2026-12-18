import { Suspense } from "react";
import { Hero } from "@/components/Hero";
import { Simulator } from "@/components/Simulator";

export default function Page() {
  return (
    <Suspense fallback={<Hero />}>
      <Simulator />
    </Suspense>
  );
}
