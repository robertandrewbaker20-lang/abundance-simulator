import { GENERIC_ERROR, GENERIC_LATER } from "./limits";
import { hashIp } from "./ip";
import { isRateLimited, rateWindowStart } from "./rateLimit";
import type { ChallengeStore } from "./store";
import { parseChallengeBody } from "./validate";

export type HandleResult = {
  status: number;
  body: { ok: true } | { error: string };
};

export async function handleChallenge(
  body: unknown,
  options: {
    store: ChallengeStore;
    ip: string;
    salt: string;
    now?: number;
  },
): Promise<HandleResult> {
  const now = options.now ?? Date.now();
  const parsed = parseChallengeBody(body, now);
  if (!parsed.ok) return { status: 400, body: { error: GENERIC_ERROR } };
  if (parsed.honeypot) return { status: 200, body: { ok: true } };
  if (parsed.tooFast) return { status: 400, body: { error: GENERIC_ERROR } };

  const ipHash = hashIp(options.ip, options.salt);
  const recent = await options.store.countRecent(ipHash, rateWindowStart(now));
  if (isRateLimited(recent)) return { status: 429, body: { error: GENERIC_LATER } };

  await options.store.insert({ ...parsed.value, ipHash });
  return { status: 200, body: { ok: true } };
}
