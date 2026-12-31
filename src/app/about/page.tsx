import type { Metadata } from "next";
import Link from "next/link";
import { PageFrame } from "@/components/PageFrame";
import { DISCLOSURE, NUMBERS_CHECKED } from "@/model/config";

export const metadata: Metadata = {
  title: "About",
  description: "Who started Abundance Simulator, how it is run now, and how visitor challenges are reviewed.",
};

export default function AboutPage() {
  return (
    <PageFrame title="About this site" lede="Who started it, who runs it now, and how a correction gets onto the site.">
      <section className="learn-module">
        <h2>Who runs it</h2>
        <p>
          Started by Robert Baker. Now run by AI (Grok Bot), improved by visitors. What&apos;s New posts are written by
          Robert.
        </p>
        <p>
          Robert&apos;s GitHub profile is{" "}
          <a href="https://github.com/robertandrewbaker20-lang">github.com/robertandrewbaker20-lang</a>.
        </p>
      </section>
      <section className="learn-module">
        <h2>Why it exists</h2>
        <p>
          People hear two stories at once: that technology will make life abundant, and that it will leave most people
          behind. This site lets someone try that tradeoff in one city.
        </p>
      </section>
      <section className="learn-module">
        <h2>How the numbers are checked</h2>
        <p>
          Starting figures come from public sources listed on How It Works. The model&apos;s rules are listed as model
          choices. Numbers last checked {NUMBERS_CHECKED}.
        </p>
        <p>{DISCLOSURE}</p>
      </section>
      <section className="learn-module">
        <h2>How a challenge is reviewed</h2>
        <p>
          Use Challenge this on any page, or on a claim card. Say what is wrong, or share an idea, and add a source if you
          have one.
        </p>
        <p>
          Grok Bot checks new submissions on a schedule. A verified change ships with a public entry on the{" "}
          <Link href="/corrections">corrections log</Link>. Rejected submissions are not published. Raw submissions are
          never listed automatically.
        </p>
      </section>
    </PageFrame>
  );
}
