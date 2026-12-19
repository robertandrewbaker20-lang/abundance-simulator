import type { ChoiceId, Settings } from "@/model/config";
import { sanitize } from "@/model/compute";
import type { ShareState, ShareView } from "@/lib/shareParams";

const KEY = "abundance-simulator-state";

export function readSessionState(): ShareState | null {
  try {
    const raw = sessionStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ShareState>;
    const view: ShareView = parsed.view === "guided" || parsed.view === "free" ? parsed.view : "hero";
    if (view === "hero") return null;
    const settings = sanitize(parsed.settings);
    const step = typeof parsed.step === "number" ? parsed.step : 0;
    const picked = Array.isArray(parsed.picked)
      ? parsed.picked.map((choice) => (choice === "stagnate" || choice === "balanced" || choice === "bold" ? choice : null))
      : [];
    return { view, step, settings, picked: picked as (ChoiceId | null)[] };
  } catch {
    return null;
  }
}

export function writeSessionState(state: { view: ShareView; step: number; settings: Settings; picked: (ChoiceId | null)[] }) {
  if (state.view === "hero") return;
  sessionStorage.setItem(KEY, JSON.stringify(state));
}
