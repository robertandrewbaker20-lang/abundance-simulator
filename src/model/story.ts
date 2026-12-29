import type { Settings } from "./config";

export function dayInTheLife(settings: Settings): [string, string, string] {
  return [powerSentence(settings), workSentence(settings), homeSentence(settings)];
}

function powerSentence(settings: Settings): string {
  if (settings.solar <= 25 && settings.buildout <= 30) {
    return "The evening sky is brown, and the lights flicker because the grid was never rebuilt for this much demand.";
  }
  if (settings.solar >= 60 && settings.buildout < 50) {
    return "Solar is high, but the wires and backup did not keep up, so a bright afternoon can still end in a dark kitchen.";
  }
  if (settings.solar >= 60) {
    return "Wind, solar, and batteries carry most of the day, and the street stays lit after sunset.";
  }
  if (settings.solar >= 50) {
    return "Wind and solar are about half the mix, and gas and coal still do much of the rest.";
  }
  return "The power is ordinary: mostly gas and coal, with wind and solar still a minority of the mix.";
}

function workSentence(settings: Settings): string {
  if (settings.robots >= 60 && settings.floor < 500) {
    return "Machines took a large share of the work, and with almost no floor the lost hours show up as a thinner paycheck.";
  }
  if (settings.floor >= 1500) {
    return "A real floor covers the basics, so a paycheck is extra rather than the only thing standing between the household and the bills.";
  }
  if (settings.robots >= 45) {
    return "Robots and software do more of the routine work, and the household is watching whether any of that gain reaches them.";
  }
  if (settings.workweek < 40) {
    return "Work looks familiar: a commute, a shorter week, and a little more time after the shift.";
  }
  return "Work looks familiar: a commute, a full week, and not much spare time after the shift.";
}

function homeSentence(settings: Settings): string {
  if (settings.buildout <= 10) {
    return "Almost nothing new got built, so rent and the wait for a grid hookup still decide who can stay.";
  }
  if (settings.health >= 70 && settings.buildout >= 50) {
    return "A clinic visit is easier to get, including farther from the big hospitals, and the block looks looked-after.";
  }
  if (settings.workweek <= 34) {
    return "The shorter week gives an evening back, if the work still gets done.";
  }
  return "Home is the same tight arithmetic: groceries, the power bill, and rent, with the weekend mostly used up by chores.";
}

export function pickNote(before: number, after: number, field: string): string {
  const delta = after - before;
  const moved = delta === 0 ? "The score did not move." : `The score moved from ${format(before)} to ${format(after)}.`;
  const why: Record<string, string> = {
    solar: "Cleaner power raises the score, and a weak buildout can cancel part of that gain.",
    buildout: "Building homes and grid capacity lifts the score and eases the bottleneck penalty.",
    floor: "A floor shares the gains. Without one, high automation pulls the score down.",
    robots: "Automation raises the score only when a floor and a buildout are already in place.",
    health: "Wider care access adds a smaller lift. It does not, by itself, make bills fall.",
    investment: "Public research and infrastructure add a modest lift.",
    workweek: "A shorter week adds leisure points, and it costs output unless robots cover the hours.",
  };
  return `${moved} ${why[field] ?? ""}`.trim();
}

function format(score: number): string {
  return score > 0 ? `+${score}` : String(score);
}
