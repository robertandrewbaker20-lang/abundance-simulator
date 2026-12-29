/**
 * Pure illustration model. No React.
 *
 * Steps match the verified description:
 * 1. Normalize each slider to 0..1 across its range.
 * 2. Extra growth from robots, solar, investment, and the floor.
 *    A weak buildout cuts the robot and solar gains by up to 60%.
 * 3. Year-10 GDP = $33.056T × (1 + growth)^10 × workweek factor.
 * 4. Each hour cut from 40 costs 2.5% of output; robots offset 50% to 95%.
 * 5. Cost of basics is the BLS dollar basket. Capability does not push rents.
 * 6. Real floor = nominal floor × today's basket / this scenario's basket.
 * 7. Abundance score: weighted tech progress, a sharing bonus, two penalties.
 * 8. Funding: floor cost, public investment, growth dividend, remaining gap.
 */

import {
  BASKET,
  BASKET_TOTAL,
  BANDS,
  CLEAN,
  COST,
  GROWTH,
  PRESENT_SETTINGS,
  FLOOR_TYPES,
  SCORE,
  SLIDERS,
  WARNINGS,
  type BandId,
  type FloorType,
  type Settings,
} from "./config";

export type WarningId = "grid" | "housing" | "funding" | "unshared" | "blocked" | "floor";

export type ScorePart = { id: string; label: string; points: number };

export type ModelResult = {
  input: Settings;
  score: number;
  scoreParts: ScorePart[];
  bandId: BandId;
  bandName: string;
  /** 0 = dystopia, 0.5 = the 2026 city, 1 = abundance. */
  morph: number;
  costOfBasics: number;
  costParts: {
    shelter: number;
    rent: number;
    transport: number;
    groceries: number;
    healthcare: number;
    energy: number;
  };
  realFloorAnnual: number;
  weeklyFreeTime: number;
  cleanEnergy: number;
  gdpYear10: number;
  /** The rate that satisfies gdpYear10 = gdp0 × (1 + effectiveGrowth)^10. */
  effectiveGrowth: number;
  annualGrowth: number;
  workweekFactor: number;
  funding: {
    floorCost: number;
    publicInvestment: number;
    growthDividend: number;
    gap: number;
    gapShareOfGdp: number;
  };
  warnings: { id: WarningId; label: string; text: string }[];
};

function sliderByKey(key: keyof Settings) {
  return SLIDERS.find((slider) => slider.key === key);
}

function asNumber(value: unknown): number {
  if (typeof value === "number") return value;
  if (typeof value === "string" && value.trim() !== "") return Number(value);
  return Number.NaN;
}

function clampNumber(value: unknown, min: number, max: number, fallback: number): number {
  const numeric = asNumber(value);
  if (!Number.isFinite(numeric)) return fallback;
  return Math.min(max, Math.max(min, numeric));
}

function decimalPlaces(step: number): number {
  const text = step.toString();
  const point = text.indexOf(".");
  return point === -1 ? 0 : text.length - point - 1;
}

/** Clamp, then snap to the slider step so a query value cannot drift off the control. */
function snapToStep(
  value: unknown,
  slider: { min: number; max: number; step: number; present: number },
): number {
  const clamped = clampNumber(value, slider.min, slider.max, slider.present);
  const steps = Math.round((clamped - slider.min) / slider.step);
  const snapped = Number((slider.min + steps * slider.step).toFixed(decimalPlaces(slider.step)));
  return Math.min(slider.max, Math.max(slider.min, snapped));
}

function unit(value: number, min: number, max: number): number {
  if (max === min) return 0;
  return (value - min) / (max - min);
}

export function cashShare(floorType: FloorType): number {
  if (floorType === "cash") return 1;
  if (floorType === "mix") return 0.5;
  return 0;
}

export function sanitize(input: unknown): Settings {
  const source =
    input && typeof input === "object" ? (input as Record<string, unknown>) : {};

  const solar = sliderByKey("solar")!;
  const robots = sliderByKey("robots")!;
  const health = sliderByKey("health")!;
  const floor = sliderByKey("floor")!;
  const buildout = sliderByKey("buildout")!;
  const investment = sliderByKey("investment")!;
  const workweek = sliderByKey("workweek")!;

  const rawType = source.floorType;
  const floorType: FloorType = FLOOR_TYPES.some((type) => type.id === rawType)
    ? (rawType as FloorType)
    : PRESENT_SETTINGS.floorType;

  return {
    solar: snapToStep(source.solar, solar),
    robots: snapToStep(source.robots, robots),
    health: snapToStep(source.health, health),
    floor: snapToStep(source.floor, floor),
    floorType,
    buildout: snapToStep(source.buildout, buildout),
    investment: snapToStep(source.investment, investment),
    workweek: snapToStep(source.workweek, workweek),
  };
}

function buildoutPoints(buildout: number): number {
  if (buildout >= SCORE.presentBuildout) {
    return (SCORE.weights.buildout * (buildout - SCORE.presentBuildout)) / SCORE.upsideSpan;
  }
  const shortfall = (SCORE.presentBuildout - buildout) / SCORE.presentBuildout;
  return -SCORE.downsideScoreAtZero * shortfall;
}

export function compute(input: unknown): ModelResult {
  const settings = sanitize(input);
  const solarRule = sliderByKey("solar")!;
  const robotRule = sliderByKey("robots")!;
  const floorRule = sliderByKey("floor")!;
  const buildRule = sliderByKey("buildout")!;
  const investRule = sliderByKey("investment")!;

  const solarN = unit(settings.solar, solarRule.min, solarRule.max);
  const robotN = unit(settings.robots, robotRule.min, robotRule.max);
  const healthRule = sliderByKey("health")!;
  const healthN = unit(settings.health, COST.healthPresent, healthRule.max);
  const healthGain = Math.max(0, healthN);
  const floorN = unit(settings.floor, floorRule.min, floorRule.max);
  const buildN = unit(settings.buildout, buildRule.min, buildRule.max);
  const investN = unit(settings.investment, investRule.min, investRule.max);
  const leisureN = unit(GROWTH.standardWeek - settings.workweek, 0, GROWTH.standardWeek - 24);

  const keep = 1 - GROWTH.buildoutCutMax * (1 - buildN);
  const annualGrowth =
    GROWTH.baseline +
    robotN * GROWTH.robotMax * keep +
    solarN * GROWTH.solarMax * keep +
    investN * GROWTH.investmentMax +
    floorN * GROWTH.floorMax;

  const hoursCut = GROWTH.standardWeek - settings.workweek;
  const robotOffset =
    GROWTH.robotOffsetMin + (GROWTH.robotOffsetMax - GROWTH.robotOffsetMin) * robotN;
  const workweekFactor = 1 - hoursCut * GROWTH.hourOutputCost * (1 - robotOffset);

  const gdpYear10 = GROWTH.gdp0 * (1 + annualGrowth) ** 10 * workweekFactor;
  const effectiveGrowth = (gdpYear10 / GROWTH.gdp0) ** 0.1 - 1;

  const firmingSpan = solarRule.max - COST.firmingStartsAtSolar;
  const firming =
    COST.firmingEnergyAtMaxSolarAndZeroBuildout *
    Math.max(0, (settings.solar - COST.firmingStartsAtSolar) / firmingSpan) *
    (1 - buildN);

  const firmingDollars = (firming / 100) * BASKET.energy;
  const energyDollars = Math.max(
    COST.energyFloor,
    BASKET.energy * (1 - COST.solarEnergyDrop * solarN) + firmingDollars,
  );
  const transportDollars = BASKET.transport * (1 - COST.robotTransportDrop * robotN);
  const groceryDollars = BASKET.groceries * (1 - COST.robotGroceryDrop * robotN);
  const healthCareDollars = BASKET.healthcare * (1 - COST.healthCareDrop * healthGain);

  const shelterExtra =
    COST.shelterBasketAtZeroBuildout + COST.shelterBasketPerBuildoutPoint * settings.buildout;
  const presentShelterExtra =
    COST.shelterBasketAtZeroBuildout + COST.shelterBasketPerBuildoutPoint * 30;
  // 0.356 is the prior shelter weight. It only shapes the buildout curve.
  const shelterIndex = 100 + shelterExtra / 0.356;
  const presentShelterIndex = 100 + presentShelterExtra / 0.356;
  const shelterDollars = BASKET.shelter * (shelterIndex / presentShelterIndex);
  const rentDollars =
    cashShare(settings.floorType) *
    settings.floor *
    12 *
    COST.rentPassThrough *
    (1 - buildN);

  const costOfBasics =
    shelterDollars +
    rentDollars +
    transportDollars +
    groceryDollars +
    healthCareDollars +
    energyDollars;

  const nominalAnnual = settings.floor * 12;
  const realFloorAnnual =
    costOfBasics > 0 ? (nominalAnnual * BASKET_TOTAL) / costOfBasics : nominalAnnual;

  const weeklyFreeTime = GROWTH.wakingHours - settings.workweek;

  const cleanDragSpan = solarRule.max - CLEAN.firmingStartsAtSolar;
  const cleanEnergy = clamp(
    CLEAN.base +
      CLEAN.solarPoints * solarN +
      CLEAN.buildoutPoints * buildN -
      CLEAN.firmingDrag *
        Math.max(0, (settings.solar - CLEAN.firmingStartsAtSolar) / cleanDragSpan) *
        (1 - buildN),
    0,
    100,
  );

  const driver = 0.5 * robotN + 0.5 * solarN;
  const scoreParts: ScorePart[] = [
    { id: "robots", label: "Robots and AI", points: SCORE.weights.robots * robotN },
    { id: "solar", label: "Wind, solar, and batteries", points: SCORE.weights.solar * solarN },
    { id: "buildout", label: "Housing and grid buildout", points: buildoutPoints(settings.buildout) },
    { id: "investment", label: "Public investment", points: SCORE.weights.investment * investN },
    { id: "leisure", label: "Shorter workweek", points: SCORE.weights.leisure * leisureN },
    { id: "health", label: "Health access", points: SCORE.healthWeight * healthN },
    { id: "sharing", label: "Income floor", points: SCORE.sharingBonusAtFullFloor * floorN },
    {
      id: "unshared",
      label: "Automation without a floor",
      points: -SCORE.unsharedPenalty * robotN * (1 - floorN) ** 2,
    },
    {
      id: "bottleneck",
      label: "Bottleneck penalty",
      points: -SCORE.bottleneckPenalty * driver * (1 - buildN) ** 2,
    },
  ];
  const rawScore = scoreParts.reduce((sum, part) => sum + part.points, 0);

  const score = clamp(Math.round(rawScore), -100, 100);
  const band = BANDS.find((item) => score >= item.min && score <= item.max) ?? BANDS[2]!;

  const floorCost = settings.floor * 12 * GROWTH.adults;
  const publicInvestment = (settings.investment / 100) * gdpYear10;
  const baselineGdp = GROWTH.gdp0 * (1 + GROWTH.baseline) ** 10;
  const growthDividend = GROWTH.dividendShare * (gdpYear10 - baselineGdp);
  const gap = floorCost + publicInvestment - growthDividend;
  const gapShareOfGdp = gdpYear10 > 0 ? gap / gdpYear10 : 0;

  const warnings: ModelResult["warnings"] = [];
  if (settings.solar > WARNINGS.grid.solarAbove && settings.buildout < WARNINGS.grid.buildoutBelow) {
    warnings.push(WARNINGS.grid);
  }
  const cashFloor = settings.floor * cashShare(settings.floorType);
  if (
    settings.buildout <= WARNINGS.housing.buildoutAtOrBelow &&
    cashFloor > WARNINGS.housing.cashFloorAbove
  ) {
    warnings.push(WARNINGS.housing);
  }
  if (
    settings.floor > WARNINGS.funding.floorAbove &&
    gapShareOfGdp > WARNINGS.funding.gapShareAbove
  ) {
    warnings.push(WARNINGS.funding);
  }
  if (settings.robots > WARNINGS.unshared.robotsAbove && settings.floor < WARNINGS.unshared.floorBelow) {
    warnings.push(WARNINGS.unshared);
  }
  if (settings.buildout <= WARNINGS.blocked.buildoutAtOrBelow) {
    warnings.push(WARNINGS.blocked);
  }
  if (score === -100 && warnings.length === 0) {
    warnings.push(WARNINGS.floor);
  }

  return {
    input: settings,
    score,
    scoreParts,
    bandId: band.id,
    bandName: band.name,
    morph: (score + 100) / 200,
    costOfBasics,
    costParts: {
      shelter: shelterDollars,
      rent: rentDollars,
      transport: transportDollars,
      groceries: groceryDollars,
      healthcare: healthCareDollars,
      energy: energyDollars,
    },
    realFloorAnnual,
    weeklyFreeTime,
    cleanEnergy,
    gdpYear10,
    effectiveGrowth,
    annualGrowth,
    workweekFactor,
    funding: {
      floorCost,
      publicInvestment,
      growthDividend,
      gap,
      gapShareOfGdp,
    },
    warnings,
  };
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}
