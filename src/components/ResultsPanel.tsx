import { BASKET_TOTAL } from "@/model/config";
import type { ModelResult } from "@/model/compute";
import { dayInTheLife } from "@/model/story";
import { AnimatedScore } from "@/components/AnimatedScore";
import { formatAnnual, formatMoney } from "@/lib/format";

export function ResultsPanel({ result }: { result: ModelResult }) {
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

      <div className="gauges">
        <Meter
          label="Cost of Basics"
          value={result.costOfBasics}
          min={20000}
          max={70000}
          display={`${formatAnnual(result.costOfBasics)}/yr`}
          hint={`${costDelta(result.costOfBasics)}. Today is ${formatAnnual(BASKET_TOTAL)}/yr. Lower is better.`}
          invert
        />
        <Meter
          label="What the floor buys"
          value={result.realFloorAnnual}
          min={0}
          max={36000}
          display={`${formatAnnual(result.realFloorAnnual)} / yr`}
          hint="What the floor buys: per adult, per year, in today's prices."
        />
        <Meter
          label="Weekly Free Time"
          value={result.weeklyFreeTime}
          min={72}
          max={88}
          display={`${result.weeklyFreeTime} hrs`}
          hint="Waking hours per week not at paid work."
        />
        <Meter
          label="Clean Energy & Environment"
          value={result.cleanEnergy}
          min={0}
          max={100}
          display={result.cleanEnergy.toFixed(0)}
          hint="0 to 100. Higher means a cleaner system."
        />
      </div>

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

function Meter({
  label,
  value,
  min,
  max,
  display,
  hint,
  invert = false,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  display: string;
  hint: string;
  invert?: boolean;
}) {
  const span = max - min;
  const raw = span <= 0 ? 0 : Math.min(100, Math.max(0, ((value - min) / span) * 100));
  const pct = invert ? 100 - raw : raw;
  return (
    <div className="meter">
      <div className="meter-top">
        <span>{label}</span>
        <strong>{display}</strong>
      </div>
      <div
        className="meter-track"
        role="meter"
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={Math.round(value)}
        aria-valuetext={`${display}. ${hint}`}
        aria-label={label}
      >
        <span style={{ width: `${pct}%` }} />
      </div>
      <p className="hint">{hint}</p>
    </div>
  );
}

function costDelta(cost: number): string {
  const delta = (cost / BASKET_TOTAL - 1) * 100;
  const rounded = Math.round(delta * 10) / 10;
  const signed = rounded > 0 ? `+${rounded.toFixed(1)}` : rounded.toFixed(1);
  return `${signed}% vs. today`;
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
