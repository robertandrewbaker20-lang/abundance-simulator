import type { RefObject } from "react";
import { VIDEO_SRC } from "@/model/config";

export function Hero({
  titleRef,
  onStart,
  onFree,
  onContinue,
  latestPost,
}: {
  titleRef?: RefObject<HTMLHeadingElement | null>;
  onStart?: () => void;
  onFree?: () => void;
  onContinue?: () => void;
  latestPost?: { title: string; slug: string } | null;
}) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-frame">
        <p className="eyebrow">2036 INTERACTIVE MODEL</p>
        <h1 id="hero-title" tabIndex={-1} ref={titleRef}>
          Abundance Simulator
        </h1>
        <p className="lede">
          Make seven choices about energy, robots, housing, health, and who shares the gains. Watch one city change with each one.
        </p>
        {VIDEO_SRC ? (
          <video className="hero-video" controls src={VIDEO_SRC}>
            <track kind="captions" />
          </video>
        ) : null}
        <div className="hero-actions">
          <button type="button" className="btn primary" onClick={onStart}>
            Start the seven decisions
          </button>
          <button type="button" className="btn secondary" onClick={onFree}>
            Jump straight to Free Play
          </button>
          {onContinue ? (
            <button type="button" className="btn secondary" onClick={onContinue}>
              Continue where you left off
            </button>
          ) : null}
        </div>
        {latestPost ? (
          <p className="latest-note">
            Latest note: <a href={`/whats-new/${latestPost.slug}/`}>{latestPost.title}</a>
          </p>
        ) : null}
      </div>
    </section>
  );
}
