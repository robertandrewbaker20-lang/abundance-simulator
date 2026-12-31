import type { Metadata } from "next";
import { PageFrame } from "@/components/PageFrame";
import { listChangelog } from "@/lib/changelog";

export const metadata: Metadata = {
  title: "Corrections",
  description: "Public record of verified changes to Abundance Simulator. Raw submissions are not listed here.",
};

export default function CorrectionsPage() {
  const entries = listChangelog();
  return (
    <PageFrame
      title="Corrections"
      lede="Verified changes, with the reason, the sources, and a link to the pull request. Raw submissions stay unpublished."
      scene="present"
    >
      {entries.map((entry) => (
        <article key={entry.slug} className="learn-module changelog-entry">
          <p className="verdict">{entry.date}</p>
          <h2>{entry.title}</h2>
          <p>
            <strong>What changed. </strong>
            {entry.changed}
          </p>
          <p>
            <strong>Why. </strong>
            {entry.why}
          </p>
          {entry.evidence.length > 0 ? (
            <p className="sources">
              {entry.evidence.map((item) => (
                <a key={item.href} href={item.href} target="_blank" rel="noopener noreferrer">
                  {item.label}
                </a>
              ))}
            </p>
          ) : null}
          <p className="quiet">{entry.credit}</p>
          {entry.pr ? (
            <p>
              <a href={entry.pr} target="_blank" rel="noopener noreferrer">
                Pull request
              </a>
            </p>
          ) : null}
        </article>
      ))}
    </PageFrame>
  );
}
