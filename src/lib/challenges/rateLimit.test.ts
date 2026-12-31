import { describe, expect, it } from "vitest";
import { hashIp } from "./ip";
import { isRateLimited, rateWindowStart } from "./rateLimit";

describe("rate limit", () => {
  it("allows the first five submissions in the window", () => {
    expect(isRateLimited(0)).toBe(false);
    expect(isRateLimited(4)).toBe(false);
  });

  it("blocks the sixth submission from the same IP hash", () => {
    expect(isRateLimited(5)).toBe(true);
    expect(isRateLimited(9)).toBe(true);
  });

  it("starts the window one hour earlier", () => {
    const now = Date.parse("2026-12-31T12:00:00.000Z");
    expect(rateWindowStart(now).toISOString()).toBe("2026-12-31T11:00:00.000Z");
  });

  it("hashes the same IP the same way and never returns the raw address", () => {
    const first = hashIp("203.0.113.10", "test-salt");
    const second = hashIp("203.0.113.10", "test-salt");
    const other = hashIp("203.0.113.11", "test-salt");
    expect(first).toBe(second);
    expect(first).not.toBe(other);
    expect(first).not.toContain("203.0.113.10");
    expect(first).toHaveLength(64);
  });
});
