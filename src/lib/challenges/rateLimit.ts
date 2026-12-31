import { CHALLENGE_LIMITS } from "./limits";

export function isRateLimited(recentCount: number, max = CHALLENGE_LIMITS.rateMax): boolean {
  return recentCount >= max;
}

export function rateWindowStart(now: number, windowMs = CHALLENGE_LIMITS.rateWindowMs): Date {
  return new Date(now - windowMs);
}
