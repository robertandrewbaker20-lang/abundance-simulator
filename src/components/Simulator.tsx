"use client";

import { useEffect, useMemo, useState } from "react";
import { Cityscape } from "@/components/Cityscape";
import { LearnDialog, MythDialog } from "@/components/Dialogs";
import { ResultsPanel } from "@/components/ResultsPanel";
import {
  DISCLOSURE,
  FLOOR_TYPES,
  GUIDED,
  GUIDED_START,
  PRESETS,
  PRESENT_SETTINGS,
  SLIDERS,
  VIDEO_SRC,
  type ChoiceId,
  type Settings,
} from "@/model/config";
import { compute } from "@/model/compute";
import { formatScore } from "@/lib/format";

type View = "hero" | "guided" | "free";

type Props = {
  initialParams: Record<string, string | undefined>;
};

export function Simulator({ initialParams }: Props) {
  const initial = useMemo(() => readParams(initialParams), [initialParams]);
  const [view, setView] = useState<View>(initial.view);
  const [step, setStep] = useState(initial.step);
  const [settings, setSettings] = useState<Settings>(initial.settings);
  const [picked, setPicked] = useState<(ChoiceId | null)[]>(initial.picked);
  const [menuOpen, setMenuOpen] = useState(false);
  const [learnOpen, setLearnOpen] = useState(false);
  const [mythOpen, setMythOpen] = useState(false);

  const result = useMemo(() => compute(settings), [settings]);
  const current = GUIDED[step] ?? GUIDED[0]!;

  useEffect(() => {
    const params = new URLSearchParams();
    params.set("solar", String(settings.solar));
    params.set("robots", String(settings.robots));
    params.set("floor", String(settings.floor));
    params.set("type", settings.floorType);
    params.set("buildout", String(settings.buildout));
    params.set("invest", String(settings.investment));
    params.set("week", String(settings.workweek));
    params.set("view", view);
    if (view === "guided") params.set("step", String(step + 1));
    const next = `${window.location.pathname}?${params.toString()}`;
    window.history.replaceState(null, "", next);
  }, [settings, view, step]);

  function startGuided() {
    setSettings(GUIDED_START);
    setPicked(GUIDED.map(() => null));
    setStep(0);
    setView("guided");
    setMenuOpen(false);
  }

  function jumpToFreePlay() {
    setSettings(PRESENT_SETTINGS);
    setView("free");
    setMenuOpen(false);
  }

  function choose(choice: ChoiceId, value: number) {
    setSettings((currentSettings) => ({ ...currentSettings, [current.field]: value }));
    setPicked((currentPicked) => {
      const next = [...currentPicked];
      next[step] = choice;
      return next;
    });
  }

  function goNext() {
    if (!picked[step]) return;
    if (step >= GUIDED.length - 1) {
      setView("free");
      return;
    }
    setStep((value) => value + 1);
  }

  function goBack() {
    if (step === 0) {
      setView("hero");
      return;
    }
    setStep((value) => value - 1);
  }

  function applyPreset(settingsNext: Settings) {
    setSettings(settingsNext);
  }

  const live = `Abundance Score ${formatScore(result.score)}, ${result.bandName}`;

  return (
    <div className={`app view-${view}`} data-band={result.bandId}>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="topbar">
        <p className="brand">Abundance Simulator</p>
        <button
          type="button"
          className="menu-button"
          aria-expanded={menuOpen}
          aria-controls="site-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          Menu
        </button>
        <nav id="site-menu" className={menuOpen ? "site-menu open" : "site-menu"} aria-label="Sections">
          <button
            type="button"
            onClick={() => {
              setLearnOpen(true);
              setMenuOpen(false);
            }}
          >
            Learn the Basics
          </button>
          <button
            type="button"
            onClick={() => {
              setMythOpen(true);
              setMenuOpen(false);
            }}
          >
            Myth-Busters
          </button>
        </nav>
      </header>

      <div className="sr-only" aria-live="polite">
        {view === "hero" ? "" : live}
      </div>

      <main id="main">
        {view === "hero" ? (
          <Hero onStart={startGuided} onFree={jumpToFreePlay} />
        ) : null}

        {view !== "hero" ? (
          <Cityscape morph={result.morph} />
        ) : null}

        {view === "guided" ? (
          <section className="decision" aria-labelledby="decision-title">
            <p className="eyebrow">
              Decision {step + 1} of {GUIDED.length}
            </p>
            <h1 id="decision-title">{current.lever}</h1>
            <p className="sentence">{current.sentence}</p>
            <div className="choices" role="group" aria-label={current.lever}>
              {current.choices.map((choice) => (
                <button
                  key={choice.id}
                  type="button"
                  className="choice"
                  aria-pressed={picked[step] === choice.id}
                  onClick={() => choose(choice.id, choice.value)}
                >
                  <span className="choice-label">{choice.label}</span>
                  <span className="choice-value">{formatChoice(current.field, choice.value)}</span>
                  <span className="choice-detail">{choice.detail}</span>
                </button>
              ))}
            </div>
            {current.field === "floor" ? (
              <fieldset className="floor-type">
                <legend>Floor type</legend>
                {FLOOR_TYPES.map((type) => (
                  <label key={type.id}>
                    <input
                      type="radio"
                      name="floorType"
                      value={type.id}
                      checked={settings.floorType === type.id}
                      onChange={() =>
                        setSettings((currentSettings) => ({
                          ...currentSettings,
                          floorType: type.id,
                        }))
                      }
                    />
                    <span>
                      <strong>{type.label}</strong>
                      <small>{type.hint}</small>
                    </span>
                  </label>
                ))}
              </fieldset>
            ) : null}
            <div className="decision-nav">
              <button type="button" className="btn secondary" onClick={goBack}>
                Back
              </button>
              <button type="button" className="btn primary" onClick={goNext} disabled={!picked[step]}>
                {step === GUIDED.length - 1 ? "Open Free Play" : "Next decision"}
              </button>
            </div>
          </section>
        ) : null}

        {view === "free" ? (
          <section className="sandbox" aria-labelledby="free-title">
            <p className="eyebrow">Free Play</p>
            <h1 id="free-title">Move any lever</h1>
            <p className="sentence">
              Your guided choices are already here. Presets jump to a whole future at once.
            </p>
            <div className="presets" role="group" aria-label="Presets">
              {PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  className="preset"
                  aria-pressed={sameSettings(settings, preset.settings)}
                  onClick={() => applyPreset(preset.settings)}
                >
                  {preset.label}
                </button>
              ))}
            </div>
            <div className="sliders">
              {SLIDERS.map((slider) => (
                <label key={slider.key} className="slider">
                  <span className="slider-top">
                    <span>{slider.label}</span>
                    <strong>{slider.format(settings[slider.key])}</strong>
                  </span>
                  <input
                    type="range"
                    min={slider.min}
                    max={slider.max}
                    step={slider.step}
                    value={settings[slider.key]}
                    aria-valuetext={`${slider.format(settings[slider.key])} ${slider.unit}`}
                    onChange={(event) => {
                      const value = Number(event.target.value);
                      setSettings((currentSettings) => ({
                        ...currentSettings,
                        [slider.key]: value,
                      }));
                    }}
                  />
                  <small>
                    {slider.unit}. Today: {slider.format(slider.present)}.
                  </small>
                </label>
              ))}
            </div>
            <fieldset className="floor-type">
              <legend>Floor type</legend>
              {FLOOR_TYPES.map((type) => (
                <label key={type.id}>
                  <input
                    type="radio"
                    name="freeFloorType"
                    value={type.id}
                    checked={settings.floorType === type.id}
                    onChange={() =>
                      setSettings((currentSettings) => ({
                        ...currentSettings,
                        floorType: type.id,
                      }))
                    }
                  />
                  <span>
                    <strong>{type.label}</strong>
                    <small>{type.hint}</small>
                  </span>
                </label>
              ))}
            </fieldset>
          </section>
        ) : null}

        {view !== "hero" ? <ResultsPanel result={result} /> : null}
      </main>

      <footer className="badge-bar">
        <p>{DISCLOSURE}</p>
      </footer>

      <LearnDialog open={learnOpen} onClose={() => setLearnOpen(false)} />
      <MythDialog open={mythOpen} onClose={() => setMythOpen(false)} />
    </div>
  );
}

function Hero({ onStart, onFree }: { onStart: () => void; onFree: () => void }) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-frame">
        <p className="eyebrow">2035, if we choose it</p>
        <h1 id="hero-title">Abundance Simulator</h1>
        <p className="lede">
          An interactive picture of a future with abundant AI, solar, batteries, autonomous vehicles,
          robots, and orbital data centers. The city changes as you decide whether the gains are shared
          and whether we build the housing and the grid.
        </p>
        {VIDEO_SRC ? (
          <video className="hero-video" controls src={VIDEO_SRC}>
            <track kind="captions" />
          </video>
        ) : null}
        <div className="hero-actions">
          <button type="button" className="btn primary" onClick={onStart}>
            Start the 2035 Decisions
          </button>
          <button type="button" className="btn secondary" onClick={onFree}>
            Jump straight to Free Play
          </button>
        </div>
      </div>
    </section>
  );
}

function formatChoice(field: Settings[keyof Settings] extends never ? never : string, value: number): string {
  const slider = SLIDERS.find((item) => item.key === field);
  return slider ? slider.format(value) : String(value);
}

function sameSettings(a: Settings, b: Settings): boolean {
  return (
    a.solar === b.solar &&
    a.robots === b.robots &&
    a.floor === b.floor &&
    a.floorType === b.floorType &&
    a.buildout === b.buildout &&
    a.investment === b.investment &&
    a.workweek === b.workweek
  );
}

function readParams(params: Record<string, string | undefined>): {
  view: View;
  step: number;
  settings: Settings;
  picked: (ChoiceId | null)[];
} {
  const hasAny = ["solar", "robots", "floor", "type", "buildout", "invest", "week", "view"].some(
    (key) => params[key] !== undefined,
  );
  const view: View = params.view === "guided" || params.view === "free" ? params.view : "hero";
  const stepNumber = Number(params.step ?? "1");
  const step = Number.isFinite(stepNumber) ? Math.min(GUIDED.length - 1, Math.max(0, stepNumber - 1)) : 0;
  if (!hasAny) {
    return { view: "hero", step: 0, settings: PRESENT_SETTINGS, picked: GUIDED.map(() => null) };
  }
  const settings = {
    ...PRESENT_SETTINGS,
    ...compute({
      solar: params.solar,
      robots: params.robots,
      floor: params.floor,
      floorType: params.type,
      buildout: params.buildout,
      investment: params.invest,
      workweek: params.week,
    }).input,
  };
  return { view, step, settings, picked: GUIDED.map(() => null) };
}
