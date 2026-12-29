import type { ModelResult } from "@/model/compute";
import { dayInTheLife } from "@/model/story";
import { AnimatedScore } from "@/components/AnimatedScore";
import { GaugeStrip } from "@/components/GaugeStrip";
import { formatMoney } from "@/lib/format";

export function ResultsPanel({ result, showGauges = true }: { result: ModelResult; showGauges?: boolean }) {
  const sentences = dayInTheLife(result.input);
  return (
    <section className="results" aria-label="Results">
      <div className="score-block">
        <p className="eyebrow">Abundance Score</p>
        <p className="score-value">
          <AnimatedScore score={result.score} />
        </p>
        <p className="band-name">{result.bandName}</p>
        <details className="score-why">
          <summary>Why this score</summary>
          <ul>
            {result.scoreParts.map((part) => (
              <li key={part.id}>
                <span>{part.label}</span>
                <strong>{formatPoints(part.points)}</strong>
              </li>
            ))}
          </ul>
          <p className="quiet">The funding gap does not lower this score. Floor type does not change it either.</p>
        </details>
      </div>

      {showGauges ? <GaugeStrip result={result} /> : null}

      <article className="day-card" aria-labelledby="day-heading">
        <h2 id="day-heading">A day in the life</h2>
        {sentences.map((sentence) => (
          <p key={sentence}>{sentence}</p>
        ))}
      </article>

      <div className="warnings" aria-label="Warnings">
        {result.warnings.length === 0 ? (
          <p className="quiet">No warning flags at these settings.</p>
        ) : (
          <ul>
            {result.warnings.map((warning) => (
              <li key={warning.id}>
                <span className="pill">{warning.label}</span>
                <span>{warning.text}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="funding">
        <h2>How it&apos;s paid for</h2>
        <p className="quiet">Year 10, constant 2026 dollars. The remaining gap does not lower the Abundance Score.</p>
        <dl>
          <div>
            <dt>Floor cost</dt>
            <dd>{formatMoney(result.funding.floorCost)}</dd>
          </div>
          <div>
            <dt>Public investment</dt>
            <dd>{formatMoney(result.funding.publicInvestment)}</dd>
          </div>
          <div>
            <dt>Growth dividend</dt>
            <dd>{dividendLabel(result.funding.growthDividend)}</dd>
          </div>
          <div>
            <dt>Remaining gap</dt>
            <dd>{gapLabel(result.funding.gap, result.funding.gapShareOfGdp)}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

function formatPoints(points: number): string {
  const rounded = Math.round(points * 10) / 10;
  if (rounded > 0) return `+${rounded.toFixed(1)}`;
  return rounded.toFixed(1);
}

function gapLabel(gap: number, share: number): string {
  const pct = `${(Math.abs(share) * 100).toFixed(1)}% of Year-10 GDP`;
  if (gap < 0) return `Surplus (${pct})`;
  return `${formatMoney(gap)} (${pct})`;
}

function dividendLabel(value: number): string {
  if (value < 0) return `Below the baseline path by ${formatMoney(Math.abs(value))}`;
  return formatMoney(value);
}
