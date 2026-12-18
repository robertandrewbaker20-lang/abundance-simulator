import { GUIDED, type ChoiceId, type Settings } from "@/model/config";
import { sanitize } from "@/model/compute";

export type ShareView = "hero" | "guided" | "free";

export type ShareState = {
  view: ShareView;
  step: number;
  settings: Settings;
};

export const SHARE_QUERY_KEYS = [
  "solar",
  "robots",
  "floor",
  "type",
  "buildout",
  "invest",
  "week",
  "view",
  "step",
] as const;

type ReadableParams = { get(name: string): string | null };

export function parseShareParams(params: ReadableParams): ShareState {
  const viewParam = params.get("view");
  const view: ShareView = viewParam === "guided" || viewParam === "free" ? viewParam : "hero";
  const stepNumber = Number(params.get("step") ?? "1");
  const step = Number.isFinite(stepNumber)
    ? Math.min(GUIDED.length - 1, Math.max(0, Math.trunc(stepNumber) - 1))
    : 0;
  const settings = sanitize({
    solar: params.get("solar"),
    robots: params.get("robots"),
    floor: params.get("floor"),
    floorType: params.get("type"),
    buildout: params.get("buildout"),
    investment: params.get("invest"),
    workweek: params.get("week"),
  });
  return { view, step, settings };
}

export function serializeShareParams(current: URLSearchParams, state: ShareState): URLSearchParams {
  const next = new URLSearchParams(current);
  next.set("solar", String(state.settings.solar));
  next.set("robots", String(state.settings.robots));
  next.set("floor", String(state.settings.floor));
  next.set("type", state.settings.floorType);
  next.set("buildout", String(state.settings.buildout));
  next.set("invest", String(state.settings.investment));
  next.set("week", String(state.settings.workweek));
  next.set("view", state.view);
  if (state.view === "guided") next.set("step", String(state.step + 1));
  else next.delete("step");
  return next;
}

/** A guided step is already chosen when its lever matches that choice exactly. */
export function pickedFromSettings(settings: Settings): (ChoiceId | null)[] {
  return GUIDED.map((guidedStep) => {
    const match = guidedStep.choices.find((choice) => choice.value === settings[guidedStep.field]);
    return match ? match.id : null;
  });
}
