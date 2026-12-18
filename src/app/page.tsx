import { Suspense } from "react";
import { Simulator } from "@/components/Simulator";

export default function Page() {
  return (
    <Suspense fallback={<p className="sr-only">Loading the simulator</p>}>
      <Simulator />
    </Suspense>
  );
}
