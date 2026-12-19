import { PageFrame } from "@/components/PageFrame";
import { MYTHS } from "@/content/learn";

export default function MythBustersPage() {
  return (
    <PageFrame
      title="Myth-Busters"
      lede="Ten claims, with what is true, the real concern, and a source where one is already checked."
    >
      <div className="myth-grid">
        {MYTHS.map((card) => (
          <article key={card.id} className="myth-card">
            <h2>{card.myth}</h2>
            <p>
              <strong>What&apos;s true. </strong>
              {card.truth}
            </p>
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
