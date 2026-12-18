"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties, type RefObject } from "react";
import { useSearchParams } from "next/navigation";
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
  type FloorType,
  type Settings,
  type SliderKey,
} from "@/model/config";
import { compute, type ModelResult } from "@/model/compute";
import { formatScore } from "@/lib/format";
import {
  parseShareParams,
  pickedFromSettings,
  serializeShareParams,
  SHARE_QUERY_KEYS,
  type ShareView,
} from "@/lib/shareParams";

type FreeEntry = "guided" | "present" | "shared";

export function Simulator() {
  const params = useSearchParams();
  const initial = useMemo(() => parseShareParams(params), [params]);
  const [view, setView] = useState<ShareView>(initial.view);
  const [step, setStep] = useState(initial.step);
  const [settings, setSettings] = useState<Settings>(initial.settings);
  const [picked, setPicked] = useState<(ChoiceId | null)[]>(() => pickedFromSettings(initial.settings));
  const [freeEntry, setFreeEntry] = useState<FreeEntry>(initial.view === "free" ? "shared" : "present");
  const [menuOpen, setMenuOpen] = useState(false);
  const [learnOpen, setLearnOpen] = useState(false);
  const [mythOpen, setMythOpen] = useState(false);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");
  const titleRef = useRef<HTMLHeadingElement>(null);
  const skipFocus = useRef(true);
  const bandRef = useRef(initial.view === "hero" ? "" : compute(initial.settings).bandId);
  const [announcement, setAnnouncement] = useState("");

  const result = useMemo(() => compute(settings), [settings]);
  const current = GUIDED[step] ?? GUIDED[0]!;
  const unshared = result.warnings.some((warning) => warning.id === "unshared");

  useEffect(() => {
    if (skipFocus.current) {
      skipFocus.current = false;
      return;
    }
    titleRef.current?.focus();
  }, [view, step]);

  useEffect(() => {
    if (bandRef.current === result.bandId) return;
    bandRef.current = result.bandId;
    if (view === "hero") return;
    setAnnouncement(`Abundance Score ${formatScore(result.score)}, ${result.bandName}`);
  }, [result.bandId, result.bandName, result.score, view]);

  useEffect(() => {
    const currentParams = new URLSearchParams(window.location.search);
    const hash = window.location.hash;
    if (view === "hero") {
      const hadShare = SHARE_QUERY_KEYS.some((key) => currentParams.has(key));
      if (!hadShare) return;
      for (const key of SHARE_QUERY_KEYS) currentParams.delete(key);
      const query = currentParams.toString();
      window.history.replaceState(null, "", `${window.location.pathname}${query ? `?${query}` : ""}${hash}`);
      return;
    }
    const next = serializeShareParams(currentParams, { view, step, settings });
    const url = `${window.location.pathname}?${next.toString()}${hash}`;
    if (`${window.location.pathname}${window.location.search}${hash}` !== url) {
      window.history.replaceState(null, "", url);
    }
  }, [settings, view, step]);

  useEffect(() => {
    if (!menuOpen) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }
    function onPointer(event: PointerEvent) {
      const target = event.target;
      if (!(target instanceof Node)) return;
      const menu = document.getElementById("site-menu");
      const button = document.querySelector(".menu-button");
      if (menu?.contains(target) || button?.contains(target)) return;
      setMenuOpen(false);
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [menuOpen]);

  function startGuided() {
    setSettings(GUIDED_START);
    setPicked(GUIDED.map(() => null));
    setStep(0);
    setView("guided");
    setMenuOpen(false);
  }

  function jumpToFreePlay() {
    setSettings(PRESENT_SETTINGS);
    setFreeEntry("present");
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
      setFreeEntry("guided");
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

  async function copyShareLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
    window.setTimeout(() => setCopyState("idle"), 2000);
  }

  const freeCopy =
    freeEntry === "guided"
      ? "Your guided choices are already here. Presets jump to a whole future at once."
      : sameSettings(settings, PRESENT_SETTINGS)
        ? "Starting from Present Day 2026. Move any lever or pick a preset."
        : "Move any lever, or pick a preset to jump to a whole future at once.";

  return (
    <div className={`app view-${view}`} data-band={view === "hero" ? "present" : result.bandId}>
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
        {announcement}
      </div>

      <main id="main">
        {view === "hero" ? (
          <Hero titleRef={titleRef} onStart={startGuided} onFree={jumpToFreePlay} />
        ) : (
          <div className="stage">
            <div className="stage-visual">
              <Cityscape
                morph={result.morph}
                solar={settings.solar}
                robots={settings.robots}
                buildout={settings.buildout}
                investment={settings.investment}
                workweek={settings.workweek}
              />
              <ScoreBadge result={result} />
            </div>
            <div className="stage-controls">
              {view === "guided" ? (
                <section className="decision" aria-labelledby="decision-title">
                  <p className="eyebrow">
                    Decision {step + 1} of {GUIDED.length}
                  </p>
                  <h1 id="decision-title" tabIndex={-1} ref={titleRef}>
                    {current.lever}
                  </h1>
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
                  {step < 3 && unshared ? (
                    <p className="context-note">
                      No income floor yet — Decision 4 decides whether automation&apos;s gains are shared.
                    </p>
                  ) : null}
                  {current.field === "floor" ? (
                    <FloorTypeField
                      name="floorType"
                      value={settings.floorType}
                      onChange={(floorType) => setSettings((currentSettings) => ({ ...currentSettings, floorType }))}
                    />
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
              ) : (
                <section className="sandbox" aria-labelledby="free-title">
                  <p className="eyebrow">Free Play</p>
                  <h1 id="free-title" tabIndex={-1} ref={titleRef}>
                    Move any lever
                  </h1>
                  <p className="sentence">{freeCopy}</p>
                  <div className="presets" role="group" aria-label="Presets">
                    {PRESETS.map((preset) => (
                      <button
                        key={preset.id}
                        type="button"
                        className="preset"
                        aria-pressed={sameSettings(settings, preset.settings)}
                        onClick={() => setSettings(preset.settings)}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                  <div className="sliders">
                    {SLIDERS.map((slider) => {
                      const fill = ((settings[slider.key] - slider.min) / (slider.max - slider.min)) * 100;
                      return (
                      <label
                        key={slider.key}
                        className={slider.key === "floor" && unshared ? "slider slider-alert" : "slider"}
                        style={{ "--fill": `${fill}%` } as CSSProperties}
                      >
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
                      );
                    })}
                  </div>
                  <FloorTypeField
                    name="freeFloorType"
                    value={settings.floorType}
                    onChange={(floorType) => setSettings((currentSettings) => ({ ...currentSettings, floorType }))}
                  />
                  <div className="share-row">
                    <button type="button" className="btn secondary" onClick={copyShareLink}>
                      Copy share link
                    </button>
                    {copyState === "copied" ? <p role="status">Link copied</p> : null}
                    {copyState === "failed" ? <p role="status">Copy the address bar instead.</p> : null}
                  </div>
                </section>
              )}
              <ResultsPanel result={result} />
            </div>
          </div>
        )}
      </main>

      <footer className="badge-bar">
        <p>{DISCLOSURE}</p>
      </footer>

      <LearnDialog open={learnOpen} onClose={() => setLearnOpen(false)} />
      <MythDialog open={mythOpen} onClose={() => setMythOpen(false)} />
    </div>
  );
}

function Hero({
  titleRef,
  onStart,
  onFree,
}: {
  titleRef: RefObject<HTMLHeadingElement | null>;
  onStart: () => void;
  onFree: () => void;
}) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-frame">
        <p className="eyebrow">2035 INTERACTIVE MODEL</p>
        <h1 id="hero-title" tabIndex={-1} ref={titleRef}>
          Abundance Simulator
        </h1>
        <p className="lede">
          Choose how far to push solar, robots, and a shared floor.
          The city shows what that future looks like.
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

function ScoreBadge({ result }: { result: ModelResult }) {
  return (
    <div className="score-badge">
      <p className="eyebrow">Abundance Score</p>
      <p>
        <strong>{formatScore(result.score)}</strong> {result.bandName}
      </p>
      {result.warnings.length > 0 ? (
        <div className="badge-pills">
          {result.warnings.map((warning) => (
            <span key={warning.id} className="pill">
              {warning.label}
            </span>
          ))}
        </div>
      ) : null}
    </div>
  );
}

function FloorTypeField({
  name,
  value,
  onChange,
}: {
  name: string;
  value: FloorType;
  onChange: (next: FloorType) => void;
}) {
  return (
    <fieldset className="floor-type">
      <legend>Floor type</legend>
      {FLOOR_TYPES.map((type) => (
        <label key={type.id}>
          <input
            type="radio"
            name={name}
            value={type.id}
            checked={value === type.id}
            onChange={() => onChange(type.id)}
          />
          <span>
            <strong>{type.label}</strong>
            <small>{type.hint}</small>
          </span>
        </label>
      ))}
    </fieldset>
  );
}

function formatChoice(field: SliderKey, value: number): string {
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
