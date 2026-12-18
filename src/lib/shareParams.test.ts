import { describe, expect, it } from "vitest";
import { PRESENT_SETTINGS } from "@/model/config";
import { parseShareParams, pickedFromSettings, serializeShareParams } from "./shareParams";

describe("share params", () => {
  it("parses a guided link and snaps slider steps", () => {
    const parsed = parseShareParams(
      new URLSearchParams("view=guided&step=4&floor=17&invest=1.1000000000000001&type=mix&utm_source=keep"),
    );
    expect(parsed.view).toBe("guided");
    expect(parsed.step).toBe(3);
    expect(parsed.settings.floor).toBe(0);
    expect(parsed.settings.investment).toBe(1.1);
    expect(parsed.settings.floorType).toBe("mix");
  });

  it("keeps unknown params and writes the guided step", () => {
    const current = new URLSearchParams("utm_source=newsletter&solar=10");
    const next = serializeShareParams(current, {
      view: "guided",
      step: 1,
      settings: { ...PRESENT_SETTINGS, solar: 80, floorType: "mix" },
    });
    expect(next.get("utm_source")).toBe("newsletter");
    expect(next.get("view")).toBe("guided");
    expect(next.get("step")).toBe("2");
    expect(next.get("solar")).toBe("80");
    expect(next.get("invest")).toBe("1");
  });

  it("drops the step outside guided mode", () => {
    const next = serializeShareParams(new URLSearchParams("step=3&utm_campaign=spring"), {
      view: "free",
      step: 2,
      settings: PRESENT_SETTINGS,
    });
    expect(next.get("view")).toBe("free");
    expect(next.has("step")).toBe(false);
    expect(next.get("utm_campaign")).toBe("spring");
  });

  it("marks a guided choice pressed when the lever matches", () => {
    const picked = pickedFromSettings({ ...PRESENT_SETTINGS, solar: 80, robots: 75, floorType: "mix" });
    expect(picked[0]).toBe("bold");
    expect(picked[1]).toBe("bold");
    expect(picked[2]).toBeNull();
  });
});
