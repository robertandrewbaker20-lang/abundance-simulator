"use client";

import { useState } from "react";
import { PRESETS } from "@/model/config";
import { compute } from "@/model/compute";
import { formatAnnual, formatMoney, formatScore } from "@/lib/format";

export function CompareFutures() {
  const [leftId, setLeftId] = useState(PRESETS[0]!.id);
  const [rightId, setRightId] = useState(PRESETS[1]!.id);
  const left = PRESETS.find((preset) => preset.id === leftId) ?? PRESETS[0]!;
  const right = PRESETS.find((preset) => preset.id === rightId) ?? PRESETS[1]!;

  return (
    <div className="compare-grid">
      <FutureColumn label="First future" value={leftId} onChange={setLeftId} preset={left} />
      <FutureColumn label="Second future" value={rightId} onChange={setRightId} preset={right} />
    </div>
  );
}

function FutureColumn({
  label,
  value,
  onChange,
  preset,
}: {
  label: string;
  value: string;
  onChange: (id: string) => void;
  preset: (typeof PRESETS)[number];
}) {
  const result = compute(preset.settings);
  return (
    <section className="myth-card">
      <label>
        {label}
        <select value={value} onChange={(event) => onChange(event.target.value)}>
          {PRESETS.map((item) => (
            <option key={item.id} value={item.id}>
              {item.label}
            </option>
          ))}
        </select>
      </label>
      <p>
        Abundance Score <strong>{formatScore(result.score)}</strong> · {result.bandName}
      </p>
      <p>Cost of Basics {formatAnnual(result.costOfBasics)}/yr</p>
      <p>Funding gap {formatMoney(result.funding.gap)}. This gap does not lower the score.</p>
    </section>
  );
}
