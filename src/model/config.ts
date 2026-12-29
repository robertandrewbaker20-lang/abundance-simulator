/**
 * Every tunable weight, range, threshold, preset, guided choice, band,
 * and warning rule. The formulas in compute.ts read only this file.
 *
 * Growth, workweek, basket, funding, and the score weights follow the
 * verified illustration model (spec section 9). Penalty sizes and the
 * cost-of-basics drops are the calibration that reproduces the published
 * scenario table. Change them here; do not scatter magic numbers.
 */

export type FloorType = "cash" | "capability" | "mix";

export type Settings = {
  solar: number;
  robots: number;
  health: number;
  floor: number;
  floorType: FloorType;
  buildout: number;
  investment: number;
  workweek: number;
};

export type SliderKey = Exclude<keyof Settings, "floorType">;

export const FLOOR_TYPES: { id: FloorType; label: string; hint: string }[] = [
  {
    id: "cash",
    label: "Cash (UBI)",
    hint: "A cash floor. It can push rents when housing is scarce.",
  },
  {
    id: "capability",
    label: "Services and tools",
    hint: "Training, care, and computing instead of cash. The model assumes this does not raise rents.",
  },
  {
    id: "mix",
    label: "Mix",
    hint: "Half cash, half services and tools. The default in guided mode and free play.",
  },
];

export const SLIDERS: {
  key: SliderKey;
  label: string;
  unit: string;
  min: number;
  max: number;
  step: number;
  present: number;
  format: (value: number) => string;
}[] = [
  {
    key: "solar",
    label: "Wind, solar & batteries",
    unit: "% of US electricity",
    min: 20,
    max: 90,
    step: 1,
    present: 20,
    format: (value) => `${Math.round(value)}%`,
  },
  {
    key: "robots",
    label: "Robot & AI Adoption",
    unit: "% of automatable tasks",
    min: 10,
    max: 90,
    step: 1,
    present: 10,
    format: (value) => `${Math.round(value)}%`,
  },
  {
    key: "health",
    label: "Health: AI Diagnostics & Care Access",
    unit: "care access",
    min: 0,
    max: 100,
    step: 1,
    present: 20,
    format: (value) => healthLabel(value),
  },
  {
    key: "floor",
    label: "Income floor",
    unit: "per adult per month",
    min: 0,
    max: 2500,
    step: 50,
    present: 0,
    format: (value) => `$${Math.round(value).toLocaleString("en-US")}/mo`,
  },
  {
    key: "buildout",
    label: "Housing & Grid Buildout",
    unit: "model index for homes and the grid",
    min: 0,
    max: 100,
    step: 1,
    present: 30,
    format: (value) => buildoutLabel(value),
  },
  {
    key: "investment",
    label: "Government R&D & Infrastructure",
    unit: "% of GDP",
    min: 1,
    max: 8,
    step: 0.1,
    present: 1,
    format: (value) => `${value.toFixed(1)}%`,
  },
  {
    key: "workweek",
    label: "Workweek Length",
    unit: "hours per week",
    min: 24,
    max: 40,
    step: 1,
    present: 40,
    format: (value) =>
      Math.round(value) === 40 ? "40 hr/wk (full-time norm)" : `${Math.round(value)} hr/wk`,
  },
];

export const PRESENT_SETTINGS: Settings = {
  solar: 20,
  robots: 10,
  health: 20,
  floor: 0,
  floorType: "cash",
  buildout: 30,
  investment: 1,
  workweek: 40,
};

/** Guided mode and free play start on today's sliders, with the floor type set to Mix. */
export const GUIDED_START: Settings = {
  ...PRESENT_SETTINGS,
  floorType: "mix",
};

/** Free play opens here unless a preset or an explicit floor type in the URL says otherwise. */
export const FREE_PLAY_START: Settings = { ...GUIDED_START };

export type ChoiceId = "stagnate" | "balanced" | "bold";

/** Pass 6A guided order. Old share links without order=2 still use this sequence. */
export const LEGACY_GUIDED_FIELDS: SliderKey[] = [
  "solar",
  "robots",
  "health",
  "buildout",
  "floor",
  "investment",
  "workweek",
];

export const GUIDED: {
  field: SliderKey;
  lever: string;
  sentence: string;
  choices: { id: ChoiceId; label: string; value: number; detail: string }[];
}[] = [
  {
    field: "solar",
    lever: "Wind, solar & batteries",
    sentence: "This sets how much of U.S. electricity comes from wind, solar, and batteries.",
    choices: [
      { id: "stagnate", label: "Stagnate", value: 20, detail: "Leave the mix near the model's starting share." },
      { id: "balanced", label: "Balanced", value: 50, detail: "Build until this cleaner share is about half of electricity." },
      { id: "bold", label: "Bold Abundance", value: 80, detail: "Make wind, solar, and batteries the backbone of the grid." },
    ],
  },
  {
    field: "buildout",
    lever: "Housing & Grid Buildout",
    sentence: "This sets whether we actually build homes and grid capacity.",
    choices: [
      { id: "stagnate", label: "Stagnate", value: 10, detail: "Build little new housing or grid capacity." },
      { id: "balanced", label: "Balanced", value: 50, detail: "Build enough to ease today's bottlenecks." },
      { id: "bold", label: "Bold Abundance", value: 85, detail: "Build housing and the grid as if abundance depended on it." },
    ],
  },
  {
    field: "floor",
    lever: "Income floor",
    sentence:
      "How much does every adult get each month, in cash or in services, whatever else happens? This is how the gains from automation are shared.",
    choices: [
      { id: "stagnate", label: "Stagnate", value: 0, detail: "Share none of the gains as a floor." },
      { id: "balanced", label: "Balanced", value: 750, detail: "A modest monthly floor for every adult." },
      { id: "bold", label: "Bold Abundance", value: 2000, detail: "A strong floor, still far short of a luxury income." },
    ],
  },
  {
    field: "robots",
    lever: "Robot & AI Adoption",
    sentence: "This sets how much automatable work is done by robots and AI.",
    choices: [
      { id: "stagnate", label: "Stagnate", value: 10, detail: "Keep automation near today's pace." },
      { id: "balanced", label: "Balanced", value: 45, detail: "Let robots take on a large share of automatable tasks." },
      { id: "bold", label: "Bold Abundance", value: 75, detail: "Deploy robots and AI across most work machines can do." },
    ],
  },
  {
    field: "health",
    lever: "Health: AI Diagnostics & Care Access",
    sentence: "How widely have AI diagnosis, surgical robots, and rural clinics spread?",
    choices: [
      { id: "stagnate", label: "Stagnate", value: 20, detail: "Leave care access near today's uneven baseline." },
      { id: "balanced", label: "Balanced", value: 50, detail: "Spread faster diagnosis and clinic access without assuming bills fall on their own." },
      { id: "bold", label: "Bold Abundance", value: 85, detail: "Push diagnostics and rural access hard, while billing and local surgical backup still matter." },
    ],
  },
  {
    field: "investment",
    lever: "Government R&D & Infrastructure",
    sentence: "This sets public research and infrastructure as a share of GDP.",
    choices: [
      { id: "stagnate", label: "Stagnate", value: 1, detail: "Keep public R&D and infrastructure near today's share." },
      { id: "balanced", label: "Balanced", value: 3, detail: "Lift public investment into a serious build." },
      { id: "bold", label: "Bold Abundance", value: 5, detail: "Fund a national push on research, wires, and infrastructure." },
    ],
  },
  {
    field: "workweek",
    lever: "Workweek Length",
    sentence: "This sets the length of the standard workweek.",
    choices: [
      { id: "stagnate", label: "Stagnate", value: 40, detail: "Keep the full-time week where it is." },
      { id: "balanced", label: "Balanced", value: 36, detail: "Give a few hours back if the work still gets done." },
      { id: "bold", label: "Bold Abundance", value: 32, detail: "Aim for a four-day week, paid for by higher productivity." },
    ],
  },
];

export const PRESETS: { id: string; label: string; settings: Settings; score: number }[] = [
  {
    id: "present",
    label: "Present Day 2026",
    score: 0,
    settings: { ...PRESENT_SETTINGS },
  },
  {
    id: "golden",
    label: "Golden Abundance 2036",
    score: 87,
    settings: {
      solar: 85,
      robots: 80,
      health: 90,
      floor: 2000,
      floorType: "mix",
      buildout: 90,
      investment: 5,
      workweek: 32,
    },
  },
  {
    id: "dystopia",
    label: "High-Tech Dystopia",
    score: -100,
    settings: {
      solar: 80,
      robots: 85,
      health: 70,
      floor: 0,
      floorType: "cash",
      buildout: 20,
      investment: 3,
      workweek: 40,
    },
  },
  {
    id: "stagnation",
    label: "Stagnation & Bottlenecks",
    score: -100,
    settings: {
      solar: 20,
      robots: 10,
      health: 10,
      floor: 0,
      floorType: "cash",
      buildout: 0,
      investment: 1,
      workweek: 40,
    },
  },
  {
    id: "ubc",
    label: "Services-First Future",
    score: 46,
    settings: {
      solar: 75,
      robots: 70,
      health: 75,
      floor: 1250,
      floorType: "capability",
      buildout: 80,
      investment: 4,
      workweek: 32,
    },
  },
];

export const GROWTH = {
  /** Baseline real growth, per year. */
  baseline: 0.018,
  /** Starting GDP, constant 2026 dollars. FRED Q3 2026: $33,056 billion. */
  gdp0: 33_056_000_000_000,
  /** Extra yearly growth at the top of each slider. */
  robotMax: 0.012,
  solarMax: 0.003,
  investmentMax: 0.005,
  floorMax: 0.002,
  /** Weak buildout cuts robot and solar growth gains by up to this share. */
  buildoutCutMax: 0.6,
  /** Output lost per hour cut from a 40-hour week, before the robot offset. */
  hourOutputCost: 0.025,
  /** Robots offset this share of the workweek loss at the bottom and top of the slider. */
  robotOffsetMin: 0.5,
  robotOffsetMax: 0.95,
  standardWeek: 40,
  /** Waking hours. Weekly free time = this minus the workweek. */
  wakingHours: 112,
  adults: 271_080_000,
  /** Share of GDP above the baseline path that shows up as a growth dividend. */
  dividendShare: 0.175,
};

/** BLS 2025 Consumer Expenditure Survey, middle-income quintile essentials. */
export const BASKET = {
  shelter: 15_619,
  transport: 12_265,
  healthcare: 6_099,
  groceries: 6_002,
  energy: 2_336,
};

export const BASKET_TOTAL =
  BASKET.shelter + BASKET.transport + BASKET.healthcare + BASKET.groceries + BASKET.energy;

/** US Census 2025 median household income. Shown as context, not a model input. */
export const MEDIAN_HOUSEHOLD_INCOME = 87_460;

export const COST = {
  /** Share of the home-energy slice removed when solar is at the top of its range. */
  solarEnergyDrop: 0.8,
  /** Illustration carry-over from the prior goods basket. Not a new cited statistic. */
  robotTransportDrop: 0.2,
  robotGroceryDrop: 0.1,
  /**
   * Grid-connected home energy cannot fall through fixed delivery charges.
   * Transmission and distribution are about half of a residential bill; this
   * floor keeps the slice at about $1,050/yr even at max solar and storage.
   */
  energyFloor: 1_050,
  /**
   * Midpoint of the 43–78% rent pass-through range in supply-constrained markets.
   * Applied to the annual cash portion of the floor, then scaled down as buildout rises.
   */
  rentPassThrough: 0.6,
  /** Max healthcare reduction at full health. Inside the 35–45% stickiness cap. */
  healthCareDrop: 0.4,
  healthPresent: 20,
  /**
   * Shelter's contribution to the cost index at buildout 0, before technology
   * or rent. Each buildout point then changes the basket by the slope below.
   * Together they reproduce 103.2 / 102.4 / 100.8 at buildout 0 / 10 / 30.
   */
  shelterBasketAtZeroBuildout: 3.2,
  shelterBasketPerBuildoutPoint: -0.08,
  firmingStartsAtSolar: 60,
  /** Energy-index points added at 90% solar and zero buildout. */
  firmingEnergyAtMaxSolarAndZeroBuildout: 28,
};

export const CLEAN = {
  base: 22,
  solarPoints: 58,
  buildoutPoints: 20,
  /** Points lost when solar is at 90 and buildout is 0, fading as buildout rises. */
  firmingDrag: 15,
  firmingStartsAtSolar: 75,
};

export const SCORE = {
  /** Points of the abundance score at a full normalized lever. */
  weights: {
    robots: 30,
    solar: 25,
    buildout: 25,
    investment: 10,
    leisure: 10,
  },
  /** Score points when health moves from today's 20 to 100. Zero at today's baseline. */
  healthWeight: 8,
  /** Today's buildout. Above it, buildout keeps its 25% weight. */
  presentBuildout: 30,
  /** Range from today to a full buildout. */
  upsideSpan: 70,
  /**
   * Below today, blocking housing swings the whole score:
   * buildout 0 is -100 and buildout 10 is about -67.
   */
  downsideScoreAtZero: 100,
  /** Bonus at a $2,500 floor. Grows linearly with the floor. */
  sharingBonusAtFullFloor: 5.5,
  /** Penalty at full robot adoption and a zero floor. Grows with (1 - floor)^2. */
  unsharedPenalty: 150,
  /** Penalty when robots and solar are maxed and buildout is 0. Grows with (1 - buildout)^2. */
  bottleneckPenalty: 120,
};

export type BandId = "dark" | "strained" | "present" | "bright" | "golden";

export const BANDS: {
  id: BandId;
  name: string;
  min: number;
  max: number;
  sentences: [string, string, string];
}[] = [
  {
    id: "dark",
    name: "Dark Dystopia",
    min: -100,
    max: -60,
    sentences: [
      "The lights fail again before dinner, and the street outside is a line of idling cars under a low brown sky.",
      "Rent was raised after the machines cut hours at work, and the paycheck no longer covers what it covered last year.",
      "The windows stay shut against the smog, and nobody on the block expects next year to be kinder.",
    ],
  },
  {
    id: "strained",
    name: "Strained Future",
    min: -59,
    max: -25,
    sentences: [
      "The lights stay on, but the bill stings, and the commute is still a long ribbon of brake lights.",
      "One adult picked up extra hours after a robot took the packing line; the other is waiting on a training slot that keeps slipping.",
      "Food and the bus pass get covered, and the rent math still keeps someone awake.",
    ],
  },
  {
    id: "present",
    name: "Little Changed",
    min: -24,
    max: 24,
    sentences: [
      "The alarm goes off under a gray-blue sky, and someone is already late for a shift across town.",
      "Groceries, the electric bill, and the rent all feel about the way they did last year: tight, familiar, and not getting easier.",
      "There is an evening, and most of it goes to chores, homework, and getting ready to do it again.",
    ],
  },
  {
    id: "bright",
    name: "Bright Future",
    min: 25,
    max: 59,
    sentences: [
      "The ride to work is quiet and electric, and the apartment stays warm without a scary bill.",
      "A helper robot finished the laundry during a shorter shift, and the evening is actually free.",
      "The clinic visit does not wreck the month, and the street outside looks looked-after.",
    ],
  },
  {
    id: "golden",
    name: "Golden Abundance",
    min: 60,
    max: 100,
    sentences: [
      "Sunlight hits a solar canopy over a street that used to be a parking lane, and a tram glides past without a rumble.",
      "The household floor covers the basics, so a paycheck is extra, and the workweek ends while it is still light out.",
      "A small robot waters the courtyard garden, the air smells like trees instead of exhaust, and dinner is not a race.",
    ],
  },
];

export const WARNINGS = {
  grid: {
    id: "grid",
    solarAbove: 75,
    buildoutBelow: 50,
    label: "Grid bottleneck",
    text: "Solar is high while housing and grid buildout lag. Connections, not panels, become the limit.",
  },
  housing: {
    id: "housing",
    /** Inclusive. Today's buildout of 30 still warns when a large cash floor pushes rents. */
    buildoutAtOrBelow: 30,
    cashFloorAbove: 500,
    label: "Housing inflation",
    text: "A cash floor is bidding for homes faster than we are building them.",
  },
  funding: {
    id: "funding",
    floorAbove: 1500,
    gapShareAbove: 0.05,
    label: "Funding strain",
    text: "The floor and public investment outrun the growth dividend.",
  },
  unshared: {
    id: "unshared",
    robotsAbove: 60,
    floorBelow: 500,
    label: "Gains not shared",
    text: "Robots are spreading while the floor stays too low to share the gains.",
  },
  blocked: {
    id: "blocked",
    buildoutAtOrBelow: 10,
    label: "Building blocked",
    text: "Housing and grid buildout are near the bottom. A very low score here comes from what is not being built.",
  },
  floor: {
    id: "floor",
    label: "Score at the bottom",
    text: "This combination lands at the bottom of the score. The levers are stacked against the household even though no single warning rule fired.",
  },
} as const;

/** Phase 2 cartoon. Empty on purpose: the page renders no player until a source exists. */
export const VIDEO_SRC = "";

export const DISCLOSURE =
  "Illustration Model — Not a Forecast · Starting figures come from public sources. The model's rules are one person's choices.";

export const DISCLOSURE_SHORT = "Illustration Model — Not a Forecast";

export const NUMBERS_CHECKED = "December 28, 2026";

export function buildoutLabel(value: number): string {
  const amount = Math.round(value);
  if (amount <= 15) return `Almost nothing built (${amount})`;
  if (amount <= 40) return `Slow building (${amount})`;
  if (amount <= 70) return `Steady building (${amount})`;
  return `Building flat out (${amount})`;
}

export function healthLabel(value: number): string {
  const amount = Math.round(value);
  if (amount <= 15) return `Limited access (${amount})`;
  if (amount <= 35) return `Uneven access (${amount})`;
  if (amount <= 65) return `Wider access (${amount})`;
  return `Broad access (${amount})`;
}
