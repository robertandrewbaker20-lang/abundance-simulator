import type { Metadata } from "next";
import { PageFrame } from "@/components/PageFrame";
import { DISCLOSURE, NUMBERS_CHECKED } from "@/model/config";

export const metadata: Metadata = {
  title: "About",
  description: "Who made the Abundance Simulator, how the numbers are checked, and how to send a correction.",
};

export default function AboutPage() {
  return (
    <PageFrame title="About" lede="Who made this, why it exists, and how to send a correction.">
      <section className="learn-module">
        <h2>Who made it</h2>
        <p>
          Robert Baker made the Abundance Simulator. His GitHub profile is{" "}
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
          Starting figures come from public sources listed on How It Works. The model&apos;s rules are one person&apos;s
          choices, listed as model choices. Numbers last checked {NUMBERS_CHECKED}.
        </p>
        <p>{DISCLOSURE}</p>
      </section>
      <section className="learn-module">
        <h2>Corrections</h2>
        <p>
          Send a correction through{" "}
          <a href="https://github.com/robertandrewbaker20-lang">https://github.com/robertandrewbaker20-lang</a>.
        </p>
      </section>
    </PageFrame>
  );
}
