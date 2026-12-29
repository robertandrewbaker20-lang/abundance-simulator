import Link from "next/link";
import { PageFrame } from "@/components/PageFrame";

export default function NotFound() {
  return (
    <PageFrame title="Page not found" lede="That address is not a page on this site.">
      <p>
        <Link href="/">Back to the simulator</Link>
      </p>
    </PageFrame>
  );
}
