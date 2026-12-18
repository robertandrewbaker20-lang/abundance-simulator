import { describe, expect, it } from "vitest";
import { GUIDED, GROWTH, PRESETS, PRESENT_SETTINGS, SLIDERS, type ChoiceId, type Settings } from "./config";
import { compute, sanitize } from "./compute";

function guided(choice: ChoiceId): Settings {
  const settings: Settings = { ...PRESENT_SETTINGS, floorType: "mix" };
  for (const step of GUIDED) {
    const picked = step.choices.find((item) => item.id === choice);
    if (!picked) throw new Error(`Missing ${choice} on ${step.field}`);
    settings[step.field] = picked.value;
  }
  return settings;
}

function trillions(value: number): number {
  return Math.round((value / 1e12) * 10) / 10;
}

function round1(value: number): number {
  return Math.round(value * 10) / 10;
}

const NAMED: { name: string; settings: Settings; score: number; gdp: number; cost: number; band: string }[] = [
  { name: "Present Day", settings: PRESETS[0]!.settings, score: 0, gdp: 38.2, cost: 100.8, band: "Present Day" },
  { name: "Golden Abundance", settings: PRESETS[1]!.settings, score: 80, gdp: 44.2, cost: 86.8, band: "Golden Abundance" },
  { name: "High-Tech Dystopia", settings: PRESETS[2]!.settings, score: -100, gdp: 41.6, cost: 92.8, band: "Dark Dystopia" },
  { name: "Stagnation", settings: PRESETS[3]!.settings, score: -100, gdp: 38.2, cost: 103.2, band: "Dark Dystopia" },
  { name: "UBC Capability Future", settings: PRESETS[4]!.settings, score: 40, gdp: 42.1, cost: 88.7, band: "Bright Future" },
  { name: "all Stagnate", settings: guided("stagnate"), score: -67, gdp: 38.2, cost: 102.4, band: "Dark Dystopia" },
  { name: "all Balanced", settings: guided("balanced"), score: -7, gdp: 39.6, cost: 95.3, band: "Present Day" },
  { name: "all Bold", settings: guided("bold"), score: 73, gdp: 43.4, cost: 88.2, band: "Golden Abundance" },
];

describe("verified scenarios", () => {
  it.each(NAMED)("$name matches the published score, GDP, cost, and band", (scenario) => {
    const result = compute(scenario.settings);
    expect(result.score).toBe(scenario.score);
    expect(trillions(result.gdpYear10)).toBe(scenario.gdp);
    expect(round1(result.costOfBasics)).toBe(scenario.cost);
    expect(result.bandName).toBe(scenario.band);
  });

  it("gives a negative score when robots are high and the floor is zero", () => {
    const result = compute({ ...PRESENT_SETTINGS, robots: 90, floor: 0, floorType: "cash" });
    expect(result.score).toBeLessThan(0);
  });

  it("does not give a positive score when energy is high and housing is locked", () => {
    const result = compute({ ...PRESENT_SETTINGS, solar: 90, buildout: 0 });
    expect(result.score).toBeLessThanOrEqual(0);
  });
});

describe("gdp and funding identity", () => {
  it("keeps year-10 GDP equal to $32.0T × (1 + effective growth)^10", () => {
    for (const scenario of NAMED) {
      const result = compute(scenario.settings);
      const rebuilt = GROWTH.gdp0 * (1 + result.effectiveGrowth) ** 10;
      expect(Math.abs(result.gdpYear10 - rebuilt)).toBeLessThan(1);
    }
  });

  it("makes the funding lines add up", () => {
    for (const scenario of NAMED) {
      const { funding } = compute(scenario.settings);
      const total = funding.floorCost + funding.publicInvestment;
      const financed = funding.growthDividend + funding.gap;
      expect(Math.abs(total - financed)).toBeLessThan(1);
    }
  });

  it("cuts a 24-hour week with no automation to about $30.6T", () => {
    const result = compute({ ...PRESENT_SETTINGS, workweek: 24 });
    expect(trillions(result.gdpYear10)).toBe(30.6);
    expect(result.weeklyFreeTime).toBe(88);
  });
});

describe("slider sweep", () => {
  it("stays finite and inside the published ranges", () => {
    const solars = [20, 30, 40, 50, 60, 70, 80, 90];
    const robots = [10, 20, 30, 40, 50, 60, 70, 80, 90];
    const floors = [0, 500, 1000, 1500, 2000, 2500];
    const builds = [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
    const investments = [1, 2, 3, 4, 5, 6, 7, 8];
    const weeks = [24, 28, 32, 36, 40];
    let count = 0;
    let problems = 0;

    for (const solar of solars)
      for (const robot of robots)
        for (const floor of floors)
          for (const buildout of builds)
            for (const investment of investments)
              for (const workweek of weeks) {
                count += 1;
                const result = compute({
                  solar,
                  robots: robot,
                  floor,
                  floorType: "mix",
                  buildout,
                  investment,
                  workweek,
                });
                const ok =
                  Number.isFinite(result.score) &&
                  result.score >= -100 &&
                  result.score <= 100 &&
                  result.costOfBasics >= 40 &&
                  result.costOfBasics <= 200 &&
                  result.cleanEnergy >= 0 &&
                  result.cleanEnergy <= 100 &&
                  Number.isFinite(result.gdpYear10);
                if (!ok) problems += 1;
              }

    expect(count).toBe(190080);
    expect(problems).toBe(0);
  });
});

function mulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

describe("monotonic score", () => {
  it("never falls when the floor or the buildout rises", () => {
    const random = mulberry32(20261218);
    let checks = 0;
    let drops = 0;
    while (checks < 6000) {
      const base: Settings = {
        solar: 20 + Math.floor(random() * 71),
        robots: 10 + Math.floor(random() * 81),
        floor: Math.floor(random() * 2501),
        floorType: "mix",
        buildout: Math.floor(random() * 101),
        investment: 1 + random() * 7,
        workweek: 24 + Math.floor(random() * 17),
      };
      const start = compute(base).score;
      if (base.floor < 2500) {
        checks += 1;
        const raised = compute({ ...base, floor: Math.min(2500, base.floor + 50) }).score;
        if (raised < start) drops += 1;
      }
      if (base.buildout < 100) {
        checks += 1;
        const raised = compute({ ...base, buildout: base.buildout + 1 }).score;
        if (raised < start) drops += 1;
      }
    }
    expect(drops).toBe(0);
  });
});

describe("sanitize", () => {
  it("clamps text, NaN, and out-of-range values", () => {
    const cleaned = sanitize({
      solar: "nope",
      robots: Number.NaN,
      floor: 99999,
      buildout: -40,
      investment: "0",
      workweek: 100,
      floorType: "nope",
    });
    expect(cleaned.solar).toBe(PRESENT_SETTINGS.solar);
    expect(cleaned.robots).toBe(PRESENT_SETTINGS.robots);
    expect(cleaned.floor).toBe(SLIDERS.find((slider) => slider.key === "floor")!.max);
    expect(cleaned.buildout).toBe(0);
    expect(cleaned.investment).toBe(SLIDERS.find((slider) => slider.key === "investment")!.min);
    expect(cleaned.workweek).toBe(40);
    expect(cleaned.floorType).toBe("cash");

    const result = compute(cleaned);
    expect(Number.isFinite(result.score)).toBe(true);
    expect(result.score).toBeGreaterThanOrEqual(-100);
    expect(result.score).toBeLessThanOrEqual(100);
  });

  it("accepts numeric strings from a query string", () => {
    const cleaned = sanitize({
      solar: "85",
      robots: "80",
      floor: "2000",
      buildout: "90",
      investment: "5",
      workweek: "32",
      floorType: "mix",
    });
    expect(compute(cleaned).score).toBe(80);
  });

  it("snaps off-step query values onto the slider", () => {
    const cleaned = sanitize({ floor: 17, investment: 1.1000000000000001 });
    expect(cleaned.floor).toBe(0);
    expect(cleaned.investment).toBe(1.1);
  });

  it("replaces a missing input with the present day", () => {
    expect(sanitize(undefined)).toEqual(PRESENT_SETTINGS);
    expect(sanitize(null)).toEqual(PRESENT_SETTINGS);
  });
});

describe("warning rules", () => {
  it("flags a grid bottleneck, housing inflation, unshared gains, and funding strain", () => {
    const grid = compute({ ...PRESENT_SETTINGS, solar: 80, buildout: 20 });
    expect(grid.warnings.map((warning) => warning.id)).toContain("grid");

    const housing = compute({ ...PRESENT_SETTINGS, buildout: 10, floor: 750, floorType: "cash" });
    expect(housing.warnings.map((warning) => warning.id)).toContain("housing");

    const capability = compute({
      ...PRESENT_SETTINGS,
      buildout: 10,
      floor: 750,
      floorType: "capability",
    });
    expect(capability.warnings.map((warning) => warning.id)).not.toContain("housing");

    const unshared = compute({ ...PRESENT_SETTINGS, robots: 85, floor: 0 });
    expect(unshared.warnings.map((warning) => warning.id)).toContain("unshared");

    const funding = compute({ ...PRESENT_SETTINGS, floor: 2500, investment: 8, floorType: "cash" });
    expect(funding.warnings.map((warning) => warning.id)).toContain("funding");

    const todayCash = compute({ ...PRESENT_SETTINGS, floor: 750, floorType: "cash" });
    expect(todayCash.warnings.map((warning) => warning.id)).toContain("housing");

    const justAbove = compute({ ...PRESENT_SETTINGS, buildout: 31, floor: 750, floorType: "cash" });
    expect(justAbove.warnings.map((warning) => warning.id)).not.toContain("housing");
  });
});
