import { BANDS, DISCLOSURE, type BandId } from "@/model/config";
import type { ModelResult } from "@/model/compute";
import { formatAnnual, formatMoney, formatScore } from "@/lib/format";

export function ResultsPanel({ result }: { result: ModelResult }) {
  const band = BANDS.find((item) => item.id === result.bandId) ?? BANDS[2]!;
  return (
    <section className="results" aria-label="Results">
      <div className="score-block">
        <p className="eyebrow">Abundance Score</p>
        <p className="score-value">{formatScore(result.score)}</p>
        <p className="band-name">{result.bandName}</p>
      </div>

      <div className="gauges">
        <Meter
          label="Cost of Basics"
          value={result.costOfBasics}
          min={70}
          max={120}
          display={result.costOfBasics.toFixed(1)}
          hint="Index, about 100 today. Lower is better."
        />
        <Meter
          label="Household Income & Capability Floor"
          value={result.realFloorAnnual}
          min={0}
          max={36000}
          display={`${formatAnnual(result.realFloorAnnual)} / yr`}
          hint="Real dollars per adult per year, after the cost of basics."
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
        <h3 id="day-heading">A day in the life</h3>
        {band.sentences.map((sentence) => (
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
        <h3>How it&apos;s paid for</h3>
        <p className="quiet">Year 10, constant 2026 dollars.</p>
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
            <dd>{formatMoney(result.funding.growthDividend)}</dd>
          </div>
          <div>
            <dt>Remaining gap</dt>
            <dd>{formatMoney(result.funding.gap)}</dd>
          </div>
        </dl>
      </div>

      <p className="disclosure">{DISCLOSURE}</p>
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
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  display: string;
  hint: string;
}) {
  const span = max - min;
  const pct = span <= 0 ? 0 : Math.min(100, Math.max(0, ((value - min) / span) * 100));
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

export function bandLabel(id: BandId): string {
  return BANDS.find((band) => band.id === id)?.name ?? "";
}
