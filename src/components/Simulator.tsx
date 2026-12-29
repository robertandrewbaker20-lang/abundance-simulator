"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Cityscape } from "@/components/Cityscape";
import { GaugeStrip } from "@/components/GaugeStrip";
import { Hero } from "@/components/Hero";
import { ResultsPanel } from "@/components/ResultsPanel";
import { SiteNav } from "@/components/SiteNav";
import {
  DISCLOSURE,
  DISCLOSURE_SHORT,
  FLOOR_TYPES,
  FREE_PLAY_START,
  GUIDED,
  GUIDED_START,
  PRESENT_SETTINGS,
  PRESETS,
  SLIDERS,
  type ChoiceId,
  type FloorType,
  type Settings,
  type SliderKey,
} from "@/model/config";
import { compute, type ModelResult } from "@/model/compute";
import { pickNote } from "@/model/story";
import { AnimatedScore } from "@/components/AnimatedScore";
import { formatScore } from "@/lib/format";
import { readSessionState, writeSessionState } from "@/lib/sessionState";
import { parseShareParams, serializeShareParams, SHARE_QUERY_KEYS, type ShareView } from "@/lib/shareParams";

type FreeEntry = "guided" | "present" | "shared";

export function Simulator({ latestPost = null }: { latestPost?: { title: string; slug: string } | null }) {
  const params = useSearchParams();
  const initial = useMemo(() => parseShareParams(params), [params]);
  const [view, setView] = useState<ShareView>(initial.view);
  const [step, setStep] = useState(initial.step);
  const [settings, setSettings] = useState<Settings>(initial.settings);
  const [picked, setPicked] = useState<(ChoiceId | null)[]>(initial.picked);
  const [freeEntry, setFreeEntry] = useState<FreeEntry>(initial.view === "free" ? "shared" : "present");
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");
  const [canContinue, setCanContinue] = useState(false);
  const [finished, setFinished] = useState(false);
  const [note, setNote] = useState("");
  const titleRef = useRef<HTMLHeadingElement>(null);
  const skipFocus = useRef(true);
  const restored = useRef(false);
  const historyReady = useRef(false);
  const historyKey = useRef("");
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
  }, [view, step, finished]);

  useEffect(() => {
    if (bandRef.current === result.bandId) return;
    bandRef.current = result.bandId;
    if (view === "hero") return;
    setAnnouncement(`Abundance Score ${formatScore(result.score)}, ${result.bandName}`);
  }, [result.bandId, result.bandName, result.score, view]);

  useEffect(() => {
    if (restored.current) return;
    restored.current = true;
    const currentParams = new URLSearchParams(window.location.search);
    if (SHARE_QUERY_KEYS.some((key) => currentParams.has(key))) return;
    const saved = readSessionState();
    if (saved && saved.view !== "hero") setCanContinue(true);
  }, []);

  useEffect(() => {
    function onPop() {
      const nextParams = new URLSearchParams(window.location.search);
      if (!SHARE_QUERY_KEYS.some((key) => nextParams.has(key))) {
        setView("hero");
        setFinished(false);
        return;
      }
      const shared = parseShareParams(nextParams);
      setView(shared.view);
      setStep(shared.step);
      setSettings(shared.settings);
      setPicked(shared.picked);
      setFinished(false);
    }
    function onHistory(event: PopStateEvent) {
      onPop();
      setFinished(Boolean(event.state && typeof event.state === "object" && "finished" in event.state && event.state.finished));
    }
    window.addEventListener("popstate", onHistory);
    return () => window.removeEventListener("popstate", onHistory);
  }, []);

  useEffect(() => {
    writeSessionState({ view, step, settings, picked });
  }, [view, step, settings, picked]);

  useEffect(() => {
    const currentParams = new URLSearchParams(window.location.search);
    const hash = window.location.hash;
    const key = `${view}:${step}:${finished ? "1" : "0"}`;
    if (view === "hero") {
      const hadShare = SHARE_QUERY_KEYS.some((keyName) => currentParams.has(keyName));
      if (!hadShare) return;
      for (const keyName of SHARE_QUERY_KEYS) currentParams.delete(keyName);
      const query = currentParams.toString();
      const heroUrl = `${window.location.pathname}${query ? `?${query}` : ""}${hash}`;
      if (!historyReady.current) {
        historyReady.current = true;
        historyKey.current = key;
        window.history.replaceState({ finished: false }, "", heroUrl);
      } else if (historyKey.current !== key) {
        historyKey.current = key;
        window.history.pushState({ finished: false }, "", heroUrl);
      } else {
        window.history.replaceState({ finished: false }, "", heroUrl);
      }
      return;
    }
    const next = serializeShareParams(currentParams, { view, step, settings, picked });
    const url = `${window.location.pathname}?${next.toString()}${hash}`;
    const state = { finished };
    if (!historyReady.current) {
      historyReady.current = true;
      historyKey.current = key;
      window.history.replaceState(state, "", url);
      return;
    }
    if (historyKey.current !== key) {
      historyKey.current = key;
      window.history.pushState(state, "", url);
      return;
    }
    if (`${window.location.pathname}${window.location.search}${hash}` !== url) {
      window.history.replaceState(state, "", url);
    }
  }, [settings, view, step, picked, finished]);

  function startGuided() {
    setSettings(GUIDED_START);
    setPicked(GUIDED.map(() => null));
    setStep(0);
    setFinished(false);
    setNote("");
    setView("guided");
  }

  function continueSession() {
    const saved = readSessionState();
    if (!saved || saved.view === "hero") return;
    setView(saved.view);
    setStep(Math.min(GUIDED.length - 1, Math.max(0, saved.step)));
    setSettings(saved.settings);
    setPicked(GUIDED.map((_, index) => saved.picked[index] ?? null));
    setFreeEntry(saved.view === "free" ? "shared" : "present");
    bandRef.current = compute(saved.settings).bandId;
  }

  function jumpToFreePlay() {
    setSettings(FREE_PLAY_START);
    setFreeEntry("present");
    setFinished(false);
    setView("free");
  }

  function choose(choice: ChoiceId, value: number) {
    const before = result.score;
    const nextSettings = { ...settings, [current.field]: value };
    setSettings(nextSettings);
    setNote(pickNote(before, compute(nextSettings).score, current.field));
    setPicked((currentPicked) => {
      const next = [...currentPicked];
      next[step] = choice;
      return next;
    });
  }

  function goNext() {
    if (!picked[step]) return;
    if (step >= GUIDED.length - 1) {
      setFinished(true);
      return;
    }
    setNote("");
    setStep((value) => value + 1);
  }

  function goBack() {
    if (step === 0) {
      setView("hero");
      return;
    }
    setNote("");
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
      : sameSettings(settings, FREE_PLAY_START)
        ? "Starting from Present Day 2026. Move any lever or pick a preset."
        : "Move any lever, or pick a preset to jump to a whole future at once.";

  return (
    <div className={`app view-${view}`} data-band={view === "hero" ? "present" : result.bandId}>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <SiteNav />

      <div className="sr-only" aria-live="polite">
        {announcement}
      </div>

      <main id="main">
        {view === "hero" ? (
          <Hero
            titleRef={titleRef}
            onStart={startGuided}
            onFree={jumpToFreePlay}
            onContinue={canContinue ? continueSession : undefined}
            latestPost={latestPost}
          />
        ) : finished ? (
          <EndingCard
            result={result}
            settings={settings}
            titleRef={titleRef}
            copyState={copyState}
            onShare={copyShareLink}
            onFreePlay={() => {
              setFinished(false);
              setFreeEntry("guided");
              setView("free");
            }}
            onRestart={startGuided}
          />
        ) : (
          <div className="stage">
            <div className="stage-visual">
              <div className="city-frame">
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
                <ScoreBadge result={result} />
                <p className="city-caption">One imagined city, shown three ways</p>
              </div>
              {view === "free" ? (
                <div className="stage-gauges">
                  <GaugeStrip result={result} compact />
                </div>
              ) : null}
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
                  {note ? <p className="pick-note">{note}</p> : null}
                  {step < GUIDED.findIndex((item) => item.field === "floor") && unshared ? (
                    <p className="context-note">
                      No income floor yet — the income decision decides whether automation&apos;s gains are shared.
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
                      {step === GUIDED.length - 1 ? "See your 2036" : "Next decision"}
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
                  <div className="row-actions">
                    <button type="button" className="btn secondary" onClick={startGuided}>
                      Restart guided path
                    </button>
                    <button
                      type="button"
                      className="btn secondary"
                      onClick={() => {
                        setSettings(PRESENT_SETTINGS);
                        setFreeEntry("present");
                      }}
                    >
                      Reset to today
                    </button>
                  </div>
                  <div className="presets" role="group" aria-label="Presets">
                    {PRESETS.map((preset) => (
                      <button
                        key={preset.id}
                        type="button"
                        className="preset"
                        aria-pressed={sameSettings(settings, preset.settings)}
                        onClick={() => {
                          setSettings(preset.settings);
                          setFreeEntry("present");
                        }}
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
                  <p className="latest-note">
                    <Link href="/compare">Compare two futures</Link>
                  </p>
                  {latestPost ? (
                    <p className="latest-note">
                      Latest note: <Link href={`/whats-new/${latestPost.slug}/`}>{latestPost.title}</Link>
                    </p>
                  ) : null}
                </section>
              )}
              <ResultsPanel result={result} showGauges={view !== "free"} />
            </div>
          </div>
        )}
      </main>

      <footer className="badge-bar">
        <p className="disclosure-full">{DISCLOSURE}</p>
        <p className="disclosure-short">{DISCLOSURE_SHORT}</p>
      </footer>
    </div>
  );
}

function EndingCard({
  result,
  settings,
  titleRef,
  copyState,
  onShare,
  onFreePlay,
  onRestart,
}: {
  result: ModelResult;
  settings: Settings;
  titleRef: React.RefObject<HTMLHeadingElement | null>;
  copyState: "idle" | "copied" | "failed";
  onShare: () => void;
  onFreePlay: () => void;
  onRestart: () => void;
}) {
  const drivers = [...result.scoreParts].sort((a, b) => Math.abs(b.points) - Math.abs(a.points)).slice(0, 2);
  const tryNext =
    result.score < 25
      ? "Try raising housing and grid buildout, or add a floor, and watch the score."
      : "Open Free Play and change one lever to see what the score is sensitive to.";
  return (
    <section className="ending-card" aria-labelledby="ending-title">
      <p className="eyebrow">Your 2036</p>
      <h1 id="ending-title" tabIndex={-1} ref={titleRef}>
        Abundance Score {formatScore(result.score)}
      </h1>
      <p className="band-name">{result.bandName}</p>
      <div className="ending-dream-actions">
        <Link className="btn primary dream-cta" href="/dream-wall">
          Open the Dream Wall
        </Link>
        <p className="dream-invite ending-dream">
          The score is one city. The Dream Wall walks through a day those choices could make possible.
        </p>
      </div>
      <div className="ending-city">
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
      <div className="ending-summary">
        <h2>Two biggest drivers</h2>
        <div className="ending-drivers">
          {drivers.map((part) => (
            <div key={part.id} className="ending-driver">
              <span>{part.label}</span>
              <strong>
                {part.points > 0 ? "+" : ""}
                {part.points.toFixed(1)}
              </strong>
            </div>
          ))}
        </div>
        <p>{tryNext}</p>
      </div>
      <div className="decision-nav">
        <button type="button" className="btn secondary" onClick={onShare}>
          Share this future
        </button>
        <button type="button" className="btn secondary" onClick={onFreePlay}>
          Open Free Play
        </button>
        <Link className="btn secondary" href="/compare">
          Compare two futures
        </Link>
        <button type="button" className="btn secondary" onClick={onRestart}>
          Restart guided path
        </button>
      </div>
      {copyState === "copied" ? <p role="status">Link copied</p> : null}
      {copyState === "failed" ? <p role="status">Copy the address bar instead.</p> : null}
    </section>
  );
}

function ScoreBadge({ result }: { result: ModelResult }) {
  return (
    <div className="score-badge">
      <p className="eyebrow">Abundance Score</p>
      <p>
        <strong>
          <AnimatedScore score={result.score} />
        </strong>{" "}
        {result.bandName}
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
    a.health === b.health &&
    a.floor === b.floor &&
    a.floorType === b.floorType &&
    a.buildout === b.buildout &&
    a.investment === b.investment &&
    a.workweek === b.workweek
  );
}
