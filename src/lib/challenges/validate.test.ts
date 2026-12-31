import { describe, expect, it } from "vitest";
import { parseChallengeBody } from "./validate";

const now = 1_700_000_000_000;

function valid(overrides: Record<string, unknown> = {}) {
  return {
    kind: "challenge",
    page: "/myth-busters",
    claim: "Data centers ruin the grid and drain water.",
    argument: "The water figure looks too high for 2023.",
    evidenceUrl: "https://example.com/source",
    name: "Alex",
    email: "alex@example.com",
    openedAt: now - 5000,
    website: "",
    ...overrides,
  };
}

describe("challenge validation", () => {
  it("accepts a complete challenge", () => {
    const parsed = parseChallengeBody(valid(), now);
    expect(parsed.ok).toBe(true);
    if (!parsed.ok || parsed.honeypot) throw new Error("expected a valid submission");
    expect(parsed.tooFast).toBe(false);
    expect(parsed.value.kind).toBe("challenge");
    expect(parsed.value.evidenceUrl).toBe("https://example.com/source");
  });

  it("accepts an idea with optional fields left blank", () => {
    const parsed = parseChallengeBody(
      valid({ kind: "idea", claim: "", evidenceUrl: "", name: "", email: "" }),
      now,
    );
    expect(parsed.ok).toBe(true);
    if (!parsed.ok || parsed.honeypot) throw new Error("expected a valid submission");
    expect(parsed.value.claim).toBeNull();
    expect(parsed.value.email).toBeNull();
  });

  it("rejects a short argument, a bad kind, and a non-path page", () => {
    expect(parseChallengeBody(valid({ argument: "too short" }), now).ok).toBe(false);
    expect(parseChallengeBody(valid({ kind: "note" }), now).ok).toBe(false);
    expect(parseChallengeBody(valid({ page: "https://evil.example" }), now).ok).toBe(false);
  });

  it("rejects evidence that is not an http(s) URL", () => {
    expect(parseChallengeBody(valid({ evidenceUrl: "javascript:alert(1)" }), now).ok).toBe(false);
    expect(parseChallengeBody(valid({ evidenceUrl: "ftp://example.com/file" }), now).ok).toBe(false);
    expect(parseChallengeBody(valid({ evidenceUrl: "not a url" }), now).ok).toBe(false);
  });

  it("rejects a malformed email and an overlong argument", () => {
    expect(parseChallengeBody(valid({ email: "not-an-email" }), now).ok).toBe(false);
    expect(parseChallengeBody(valid({ argument: "x".repeat(2001) }), now).ok).toBe(false);
  });

  it("treats a filled honeypot as a silent drop", () => {
    const parsed = parseChallengeBody(valid({ website: "https://spam.example" }), now);
    expect(parsed).toEqual({ ok: true, honeypot: true });
  });

  it("flags a form sent too quickly", () => {
    const parsed = parseChallengeBody(valid({ openedAt: now - 500 }), now);
    expect(parsed.ok).toBe(true);
    if (!parsed.ok || parsed.honeypot) throw new Error("expected a parsed submission");
    expect(parsed.tooFast).toBe(true);
  });
});
