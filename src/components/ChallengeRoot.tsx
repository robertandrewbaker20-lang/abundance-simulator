"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import { CHALLENGE_LIMITS, GENERIC_ERROR, GENERIC_LATER } from "@/lib/challenges/limits";

type ChallengeKind = "challenge" | "idea";

type OpenOptions = {
  claim?: string;
};

type ChallengeContextValue = {
  open: (options?: OpenOptions) => void;
};

const ChallengeContext = createContext<ChallengeContextValue | null>(null);

export function useChallenge(): ChallengeContextValue {
  const value = useContext(ChallengeContext);
  if (!value) throw new Error("ChallengeRoot is missing");
  return value;
}

export function ChallengeRoot({ children }: { children: ReactNode }) {
  const pathname = usePathname() || "/";
  const dialogRef = useRef<HTMLDialogElement>(null);
  const firstFieldRef = useRef<HTMLInputElement>(null);
  const titleId = useId();
  const [kind, setKind] = useState<ChallengeKind>("challenge");
  const [claim, setClaim] = useState("");
  const [argument, setArgument] = useState("");
  const [evidenceUrl, setEvidenceUrl] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [openedAt, setOpenedAt] = useState(0);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  const page = pathname.endsWith("/") && pathname !== "/" ? pathname.slice(0, -1) : pathname;

  const resetForm = useCallback(() => {
    setKind("challenge");
    setClaim("");
    setArgument("");
    setEvidenceUrl("");
    setName("");
    setEmail("");
    setWebsite("");
    setStatus("idle");
    setError("");
  }, []);

  const open = useCallback(
    (options?: OpenOptions) => {
      resetForm();
      setClaim(options?.claim?.trim() ?? "");
      setOpenedAt(Date.now());
      const dialog = dialogRef.current;
      if (dialog && !dialog.open) dialog.showModal();
      window.setTimeout(() => firstFieldRef.current?.focus(), 0);
    },
    [resetForm],
  );

  const close = useCallback(() => {
    dialogRef.current?.close();
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.altKey && event.shiftKey && event.key.toLowerCase() === "c" && !event.metaKey && !event.ctrlKey) {
        event.preventDefault();
        open();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const value = useMemo(() => ({ open }), [open]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setError("");
    try {
      const response = await fetch("/api/challenges", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          kind,
          page,
          claim,
          argument,
          evidenceUrl,
          name,
          email,
          website,
          openedAt,
        }),
      });
      const payload = (await response.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (!response.ok || !payload?.ok) {
        setStatus("error");
        setError(payload?.error || (response.status === 429 ? GENERIC_LATER : GENERIC_ERROR));
        return;
      }
      setStatus("sent");
    } catch {
      setStatus("error");
      setError(GENERIC_LATER);
    }
  }

  return (
    <ChallengeContext.Provider value={value}>
      {children}
      <dialog
        ref={dialogRef}
        className="sheet challenge-dialog"
        aria-labelledby={titleId}
        onClose={() => {
          if (status !== "sent") setStatus("idle");
        }}
      >
        <div className="sheet-head">
          <h2 id={titleId}>Challenge this</h2>
          <button type="button" className="btn secondary" onClick={close}>
            Close
          </button>
        </div>
        <div className="sheet-body">
          {status === "sent" ? (
            <div className="challenge-success" role="status">
              <p>Thanks. This was received and will be reviewed. It is not published automatically.</p>
              <button type="button" className="btn primary" onClick={close}>
                Done
              </button>
            </div>
          ) : (
            <form className="challenge-form" onSubmit={onSubmit}>
              <p className="challenge-help">
                Question a claim, or share an idea, with a source if you have one. Keyboard: Alt+Shift+C.
              </p>
              <fieldset>
                <legend>Type</legend>
                <label>
                  <input
                    ref={firstFieldRef}
                    type="radio"
                    name="kind"
                    checked={kind === "challenge"}
                    onChange={() => setKind("challenge")}
                  />
                  Challenge a claim
                </label>
                <label>
                  <input
                    type="radio"
                    name="kind"
                    checked={kind === "idea"}
                    onChange={() => setKind("idea")}
                  />
                  Share an idea
                </label>
              </fieldset>
              <label>
                Page
                <input type="text" name="page" value={page} readOnly />
              </label>
              {claim ? (
                <label>
                  Claim
                  <input type="text" name="claim" value={claim} readOnly />
                </label>
              ) : null}
              <label>
                {kind === "idea" ? "What's your idea" : "What's wrong"}
                <textarea
                  name="argument"
                  required
                  minLength={CHALLENGE_LIMITS.argumentMin}
                  maxLength={CHALLENGE_LIMITS.argumentMax}
                  rows={5}
                  value={argument}
                  onChange={(event) => setArgument(event.target.value)}
                />
              </label>
              <p className="challenge-count">
                {argument.trim().length} / {CHALLENGE_LIMITS.argumentMax}
              </p>
              <label>
                Evidence link <span className="quiet">optional, http or https</span>
                <input
                  type="url"
                  name="evidenceUrl"
                  inputMode="url"
                  placeholder="https://"
                  value={evidenceUrl}
                  onChange={(event) => setEvidenceUrl(event.target.value)}
                />
              </label>
              <label>
                Name <span className="quiet">optional</span>
                <input
                  type="text"
                  name="name"
                  maxLength={CHALLENGE_LIMITS.nameMax}
                  autoComplete="name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                />
              </label>
              <label>
                Email <span className="quiet">optional, only if you want a reply</span>
                <input
                  type="email"
                  name="email"
                  maxLength={CHALLENGE_LIMITS.emailMax}
                  autoComplete="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
              </label>
              <div className="challenge-honeypot" aria-hidden="true">
                <label>
                  Website
                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(event) => setWebsite(event.target.value)}
                  />
                </label>
              </div>
              <p className="challenge-consent">
                Submissions may be quoted publicly in the corrections log without the email.
              </p>
              {status === "error" ? (
                <p className="challenge-error" role="alert">
                  {error}
                </p>
              ) : null}
              <button type="submit" className="btn primary" disabled={status === "sending"}>
                {status === "sending" ? "Sending…" : "Send"}
              </button>
            </form>
          )}
        </div>
      </dialog>
    </ChallengeContext.Provider>
  );
}

export function ChallengeButton({ className }: { className?: string }) {
  const { open } = useChallenge();
  return (
    <button type="button" className={className ?? "challenge-open"} onClick={() => open()}>
      Challenge this
    </button>
  );
}

export function ChallengeClaimButton({ claim }: { claim: string }) {
  const { open } = useChallenge();
  return (
    <button type="button" className="challenge-claim" onClick={() => open({ claim })}>
      Challenge this
    </button>
  );
}
