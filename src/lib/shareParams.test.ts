import { describe, expect, it } from "vitest";
import { PRESENT_SETTINGS } from "@/model/config";
import { parseShareParams, serializeShareParams } from "./shareParams";

describe("share params", () => {
  it("parses a guided link and snaps slider steps", () => {
    const parsed = parseShareParams(
      new URLSearchParams("view=guided&step=4&floor=17&invest=1.1000000000000001&type=mix&utm_source=keep"),
    );
    expect(parsed.view).toBe("guided");
    expect(parsed.step).toBe(1);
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
      picked: ["bold", null, null, null, null, null, null],
    });
    expect(next.get("utm_source")).toBe("newsletter");
    expect(next.get("view")).toBe("guided");
    expect(next.get("step")).toBe("2");
    expect(next.get("solar")).toBe("80");
    expect(next.get("health")).toBe("20");
    expect(next.get("invest")).toBe("1");
    expect(next.get("picks")).toBe("b______");
    expect(next.get("order")).toBe("2");
    expect(next.get("type")).toBe("mix");
  });

  it("drops the step outside guided mode", () => {
    const next = serializeShareParams(new URLSearchParams("step=3&utm_campaign=spring&picks=b______"), {
      view: "free",
      step: 2,
      settings: PRESENT_SETTINGS,
      picked: ["bold", null, null, null, null, null, null],
    });
    expect(next.get("view")).toBe("free");
    expect(next.has("step")).toBe(false);
    expect(next.has("picks")).toBe(false);
    expect(next.get("utm_campaign")).toBe("spring");
  });

  it("keeps the current guided step unpicked unless picks says otherwise", () => {
    const opened = parseShareParams(new URLSearchParams("view=guided&step=1"));
    expect(opened.settings.floorType).toBe("mix");
    expect(opened.picked.every((choice) => choice === null)).toBe(true);

    const reloaded = parseShareParams(new URLSearchParams("view=guided&step=2&order=2"));
    expect(reloaded.step).toBe(1);
    expect(reloaded.picked[0]).toBe("stagnate");
    expect(reloaded.picked[1]).toBeNull();

    const explicit = parseShareParams(new URLSearchParams("view=guided&step=2&order=2&solar=80&picks=b______"));
    expect(explicit.picked[0]).toBe("bold");
    expect(explicit.picked[1]).toBeNull();

    const legacy = parseShareParams(new URLSearchParams("view=guided&step=2&solar=80&picks=b______"));
    expect(legacy.step).toBe(3);
    expect(legacy.picked[0]).toBe("bold");
    expect(legacy.picked[3]).toBeNull();
    expect(explicit.settings.floorType).toBe("mix");
  });

  it("uses mix in free play unless the link sets another floor type", () => {
    const parsed = parseShareParams(new URLSearchParams("view=free"));
    expect(parsed.settings.floorType).toBe("mix");
    expect(parsed.picked.every((choice) => choice === null)).toBe(true);
    expect(parseShareParams(new URLSearchParams("view=free&type=cash")).settings.floorType).toBe("cash");
    expect(parseShareParams(new URLSearchParams("view=free&type=capability")).settings.floorType).toBe("capability");
  });
});
