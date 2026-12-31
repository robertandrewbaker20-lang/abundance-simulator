import { CHALLENGE_LIMITS } from "./limits";

export type ChallengeKind = "challenge" | "idea";

export type ChallengeInput = {
  kind: ChallengeKind;
  page: string;
  claim: string | null;
  argument: string;
  evidenceUrl: string | null;
  name: string | null;
  email: string | null;
};

export type ParsedChallenge =
  | { ok: true; honeypot: true }
  | { ok: true; honeypot: false; tooFast: boolean; value: ChallengeInput }
  | { ok: false };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function parseChallengeBody(body: unknown, now = Date.now()): ParsedChallenge {
  if (!body || typeof body !== "object") return { ok: false };
  const raw = body as Record<string, unknown>;

  if (filled(raw.website) || filled(raw.company)) return { ok: true, honeypot: true };

  const kind = raw.kind === "challenge" || raw.kind === "idea" ? raw.kind : null;
  const page = cleanPath(raw.page);
  const argument = cleanArgument(raw.argument);
  const claim = optionalText(raw.claim, CHALLENGE_LIMITS.claimMax);
  const name = optionalText(raw.name, CHALLENGE_LIMITS.nameMax);
  const email = optionalEmail(raw.email);
  const evidenceUrl = optionalHttpUrl(raw.evidenceUrl ?? raw.evidence_url);
  const openedAt = typeof raw.openedAt === "number" ? raw.openedAt : Number(raw.openedAt);

  if (!kind || !page || !argument || argument.length < CHALLENGE_LIMITS.argumentMin) return { ok: false };
  if (claim === false || name === false || email === false || evidenceUrl === false) return { ok: false };
  if (!Number.isFinite(openedAt)) return { ok: false };

  const elapsed = now - openedAt;
  const tooFast = elapsed < CHALLENGE_LIMITS.minFillMs || elapsed > CHALLENGE_LIMITS.maxFillMs || openedAt > now + 5000;

  return {
    ok: true,
    honeypot: false,
    tooFast,
    value: {
      kind,
      page,
      claim,
      argument,
      evidenceUrl,
      name,
      email,
    },
  };
}

export function isHttpUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return (url.protocol === "http:" || url.protocol === "https:") && Boolean(url.hostname);
  } catch {
    return false;
  }
}

function filled(value: unknown): boolean {
  return typeof value === "string" && value.trim() !== "";
}

function cleanArgument(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const text = value.replace(/\r\n/g, "\n").trim();
  if (!text || text.length > CHALLENGE_LIMITS.argumentMax) return null;
  return text;
}

function optionalText(value: unknown, max: number): string | null | false {
  if (value == null || value === "") return null;
  if (typeof value !== "string") return false;
  const text = value.replace(/\s+/g, " ").trim();
  if (!text) return null;
  if (text.length > max) return false;
  return text;
}

function optionalEmail(value: unknown): string | null | false {
  if (value == null || value === "") return null;
  if (typeof value !== "string") return false;
  const email = value.trim();
  if (!email) return null;
  if (email.length > CHALLENGE_LIMITS.emailMax || !EMAIL.test(email)) return false;
  return email;
}

function optionalHttpUrl(value: unknown): string | null | false {
  if (value == null || value === "") return null;
  if (typeof value !== "string") return false;
  const href = value.trim();
  if (!href) return null;
  if (href.length > CHALLENGE_LIMITS.evidenceMax || !isHttpUrl(href)) return false;
  return href;
}

function cleanPath(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const path = value.trim();
  if (!path.startsWith("/") || path.startsWith("//") || path.length > CHALLENGE_LIMITS.pageMax) return null;
  if (path.includes("://") || path.includes("\\")) return null;
  return path;
}
