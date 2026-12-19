import { FLOOR_TYPES, GUIDED, GUIDED_START, type ChoiceId, type Settings } from "@/model/config";
import { sanitize } from "@/model/compute";

export type ShareView = "hero" | "guided" | "free";

export type ShareState = {
  view: ShareView;
  step: number;
  settings: Settings;
  picked: (ChoiceId | null)[];
};

export const SHARE_QUERY_KEYS = [
  "solar",
  "robots",
  "health",
  "floor",
  "type",
  "buildout",
  "invest",
  "week",
  "view",
  "step",
  "picks",
] as const;

const PICK_CODE: Record<ChoiceId, string> = {
  stagnate: "s",
  balanced: "m",
  bold: "b",
};

const CODE_PICK: Record<string, ChoiceId | null> = {
  s: "stagnate",
  m: "balanced",
  b: "bold",
  _: null,
};

type ReadableParams = { get(name: string): string | null };

export function parseShareParams(params: ReadableParams): ShareState {
  const viewParam = params.get("view");
  const view: ShareView = viewParam === "guided" || viewParam === "free" ? viewParam : "hero";
  const stepNumber = Number(params.get("step") ?? "1");
  const step = Number.isFinite(stepNumber)
    ? Math.min(GUIDED.length - 1, Math.max(0, Math.trunc(stepNumber) - 1))
    : 0;
  const explicitType = params.get("type");
  const settings = sanitize({
    solar: params.get("solar"),
    robots: params.get("robots"),
    health: params.get("health"),
    floor: params.get("floor"),
    floorType: explicitType,
    buildout: params.get("buildout"),
    investment: params.get("invest"),
    workweek: params.get("week"),
  });
  if (!FLOOR_TYPES.some((type) => type.id === explicitType)) {
    settings.floorType = GUIDED_START.floorType;
  }
  return { view, step, settings, picked: picksFromParams(params.get("picks"), settings, step, view) };
}

export function serializeShareParams(current: URLSearchParams, state: ShareState): URLSearchParams {
  const next = new URLSearchParams(current);
  next.set("solar", String(state.settings.solar));
  next.set("robots", String(state.settings.robots));
  next.set("health", String(state.settings.health));
  next.set("floor", String(state.settings.floor));
  next.set("type", state.settings.floorType);
  next.set("buildout", String(state.settings.buildout));
  next.set("invest", String(state.settings.investment));
  next.set("week", String(state.settings.workweek));
  next.set("view", state.view);
  if (state.view === "guided") {
    next.set("step", String(state.step + 1));
    next.set("picks", encodePicks(state.picked));
  } else {
    next.delete("step");
    next.delete("picks");
  }
  return next;
}

export function encodePicks(picked: (ChoiceId | null)[]): string {
  return GUIDED.map((_, index) => {
    const choice = picked[index];
    return choice ? PICK_CODE[choice] : "_";
  }).join("");
}

/**
 * Explicit `picks` wins. Older links only restore choices on steps already
 * passed, so the step currently on screen is never treated as chosen.
 */
export function picksFromParams(
  raw: string | null,
  settings: Settings,
  step: number,
  view: ShareView,
): (ChoiceId | null)[] {
  if (view !== "guided") return GUIDED.map(() => null);
  const explicit = raw ? decodePicks(raw) : null;
  if (explicit) return explicit;
  return GUIDED.map((guidedStep, index) => {
    if (index >= step) return null;
    const match = guidedStep.choices.find((choice) => choice.value === settings[guidedStep.field]);
    return match ? match.id : null;
  });
}

function decodePicks(raw: string): (ChoiceId | null)[] | null {
  if (raw.length !== GUIDED.length) return null;
  const picked: (ChoiceId | null)[] = [];
  for (const char of raw) {
    if (!(char in CODE_PICK)) return null;
    picked.push(CODE_PICK[char] ?? null);
  }
  return picked;
}
