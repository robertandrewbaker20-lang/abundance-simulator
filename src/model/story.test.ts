import { describe, expect, it } from "vitest";
import { PRESENT_SETTINGS } from "./config";
import { dayInTheLife } from "./story";

describe("day in the life", () => {
  it("does not call wind and solar a minority once they are about half the mix", () => {
    const [power] = dayInTheLife({ ...PRESENT_SETTINGS, solar: 55, buildout: 40 });
    expect(power).toContain("about half");
    expect(power).not.toContain("minority");
  });

  it("does not call a short workweek a full week", () => {
    const [, work] = dayInTheLife({ ...PRESENT_SETTINGS, workweek: 32, robots: 20, floor: 0 });
    expect(work).toContain("shorter week");
    expect(work).not.toContain("full week");
  });
});
