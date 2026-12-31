import type { Metadata } from "next";
import { ChallengeClaimButton } from "@/components/ChallengeRoot";
import { PageFrame } from "@/components/PageFrame";
import { MYTHS } from "@/content/learn";

export const metadata: Metadata = {
  title: "Claims, Checked",
  description: "Ten common claims, from doubters and from boosters. Each card says what holds up, what doesn't, and where the numbers come from.",
};

export default function MythBustersPage() {
  return (
    <PageFrame
      title="Claims, Checked"
      lede="Ten common claims, from doubters and from boosters. Each card says what holds up, what doesn't, and where the numbers come from."
      scene="present"
      wide
    >
      <div className="myth-grid">
        {MYTHS.map((card) => (
          <article key={card.id} className="myth-card" data-verdict={card.verdict}>
            <p className="verdict">{card.verdict}</p>
            <h2>{card.myth}</h2>
            <ChallengeClaimButton claim={card.myth} />
            <p>{card.lead}</p>
            <details>
              <summary>The numbers</summary>
              <p>
                <strong>What&apos;s true. </strong>
                {card.truth}
              </p>
            </details>
            {card.hopeful ? (
              <p>
                <strong>The hopeful side. </strong>
                {card.hopeful}
              </p>
            ) : null}
            <p>
              <strong>The real concern. </strong>
              {card.concern}
            </p>
            {card.sources.length > 0 ? (
              <p className="sources">
                {card.sources.map((source) => (
                  <a key={source.href} href={source.href} target="_blank" rel="noopener noreferrer">
                    {source.label}
                  </a>
                ))}
              </p>
            ) : null}
          </article>
        ))}
      </div>
    </PageFrame>
  );
}
