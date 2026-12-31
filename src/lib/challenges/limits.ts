export const CHALLENGE_LIMITS = {
  pageMax: 200,
  claimMax: 300,
  argumentMin: 12,
  argumentMax: 2000,
  nameMax: 80,
  emailMax: 254,
  evidenceMax: 500,
  minFillMs: 3000,
  maxFillMs: 2 * 60 * 60 * 1000,
  rateMax: 5,
  rateWindowMs: 60 * 60 * 1000,
} as const;

export const GENERIC_ERROR = "Could not send that. Check the form and try again.";
export const GENERIC_LATER = "Could not send that. Try again later.";
