"use client";

import { useEffect, useState } from "react";
import { Cityscape } from "@/components/Cityscape";
import { PRESETS, type Settings } from "@/model/config";
import { compute } from "@/model/compute";
import { readSessionState } from "@/lib/sessionState";
import { formatAnnual, formatMoney, formatScore } from "@/lib/format";

type Choice = { id: string; label: string; settings: Settings };

export function CompareFutures() {
  const [current, setCurrent] = useState<Settings | null>(null);
  const [leftId, setLeftId] = useState("present");
  const [rightId, setRightId] = useState("golden");

  useEffect(() => {
    const saved = readSessionState();
    if (saved) {
      setCurrent(saved.settings);
      setLeftId("current");
    }
  }, []);

  const choices: Choice[] = [
    ...(current ? [{ id: "current", label: "Your current future", settings: current }] : []),
    ...PRESETS.map((preset) => ({ id: preset.id, label: preset.label, settings: preset.settings })),
  ];
  const left = choices.find((choice) => choice.id === leftId) ?? choices[0]!;
  const right = choices.find((choice) => choice.id === rightId) ?? choices[1] ?? choices[0]!;

  return (
    <div className="compare-grid">
      <FutureColumn label="First future" value={left.id} choices={choices} onChange={setLeftId} settings={left.settings} />
      <FutureColumn label="Second future" value={right.id} choices={choices} onChange={setRightId} settings={right.settings} />
    </div>
  );
}

function FutureColumn({
  label,
  value,
  choices,
  onChange,
  settings,
}: {
  label: string;
  value: string;
  choices: Choice[];
  onChange: (id: string) => void;
  settings: Settings;
}) {
  const result = compute(settings);
  return (
    <section className="myth-card">
      <label>
        {label}
        <select aria-label={label} value={value} onChange={(event) => onChange(event.target.value)}>
          {choices.map((item) => (
            <option key={item.id} value={item.id}>
              {item.label}
            </option>
          ))}
        </select>
      </label>
      <div className="compare-city">
        <Cityscape
          morph={result.morph}
          bandId={result.bandId}
          solar={settings.solar}
          robots={settings.robots}
          buildout={settings.buildout}
          investment={settings.investment}
          workweek={settings.workweek}
          floor={settings.floor}
        />
      </div>
      <p className="compare-score">
        <span>Abundance Score</span>
        <strong>{formatScore(result.score)}</strong>
        <em>{result.bandName}</em>
      </p>
      <div
        className="compare-meter"
        role="meter"
        aria-label="Abundance Score, from −100 on the left to +100 on the right. Zero is the center."
        aria-valuemin={-100}
        aria-valuemax={100}
        aria-valuenow={result.score}
      >
        <span
          className="compare-meter-fill"
          data-side={result.score < 0 ? "low" : "high"}
          style={{ width: `${Math.abs(result.score) / 2}%` }}
        />
        <i className="compare-meter-zero" />
      </div>
      <p className="compare-meter-scale" aria-hidden="true">
        <span>−100</span>
        <span>0</span>
        <span>+100</span>
      </p>
      <p>Cost of Basics {formatAnnual(result.costOfBasics)}/yr</p>
      <p>Funding gap {formatMoney(result.funding.gap)}. This gap does not lower the score.</p>
    </section>
  );
}
