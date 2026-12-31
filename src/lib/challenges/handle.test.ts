import { describe, expect, it } from "vitest";
import { handleChallenge } from "./handle";
import { GENERIC_ERROR, GENERIC_LATER } from "./limits";
import { memoryChallengeStore } from "./store";

const now = 1_700_000_000_000;

function body(overrides: Record<string, unknown> = {}) {
  return {
    kind: "idea",
    page: "/explore",
    argument: "Add a card about household batteries that already ship.",
    openedAt: now - 8000,
    website: "",
    ...overrides,
  };
}

describe("handleChallenge", () => {
  it("inserts a valid row with a hashed IP", async () => {
    const store = memoryChallengeStore();
    const result = await handleChallenge(body(), {
      store,
      ip: "203.0.113.10",
      salt: "test-salt",
      now,
    });
    expect(result).toEqual({ status: 200, body: { ok: true } });
    expect(store.rows).toHaveLength(1);
    expect(store.rows[0]?.ipHash).toHaveLength(64);
    expect(store.rows[0]?.ipHash).not.toContain("203.0.113.10");
    expect(JSON.stringify(store.rows[0])).not.toContain("203.0.113.10");
  });

  it("returns a generic error for bad input and does not insert", async () => {
    const store = memoryChallengeStore();
    const result = await handleChallenge(body({ argument: "no" }), {
      store,
      ip: "203.0.113.10",
      salt: "test-salt",
      now,
    });
    expect(result).toEqual({ status: 400, body: { error: GENERIC_ERROR } });
    expect(store.rows).toHaveLength(0);
  });

  it("drops a honeypot submission without storing it", async () => {
    const store = memoryChallengeStore();
    const result = await handleChallenge(body({ website: "bot" }), {
      store,
      ip: "203.0.113.10",
      salt: "test-salt",
      now,
    });
    expect(result.status).toBe(200);
    expect(store.rows).toHaveLength(0);
  });

  it("rate-limits after five recent rows for the same IP hash", async () => {
    const store = memoryChallengeStore();
    for (let index = 0; index < 5; index += 1) {
      const result = await handleChallenge(body({ argument: `Idea number ${index + 1} is long enough.` }), {
        store,
        ip: "203.0.113.10",
        salt: "test-salt",
        now,
      });
      expect(result.status).toBe(200);
    }
    const blocked = await handleChallenge(body({ argument: "A sixth idea that is long enough." }), {
      store,
      ip: "203.0.113.10",
      salt: "test-salt",
      now,
    });
    expect(blocked).toEqual({ status: 429, body: { error: GENERIC_LATER } });
    expect(store.rows).toHaveLength(5);
  });
});
