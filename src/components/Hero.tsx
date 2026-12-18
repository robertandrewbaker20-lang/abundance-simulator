import type { RefObject } from "react";
import { VIDEO_SRC } from "@/model/config";

export function Hero({
  titleRef,
  onStart,
  onFree,
}: {
  titleRef?: RefObject<HTMLHeadingElement | null>;
  onStart?: () => void;
  onFree?: () => void;
}) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-frame">
        <p className="eyebrow">2035 INTERACTIVE MODEL</p>
        <h1 id="hero-title" tabIndex={-1} ref={titleRef}>
          Abundance Simulator
        </h1>
        <p className="lede">
          Choose how far to push solar, robots, and a shared floor.
          The city shows what that future looks like.
        </p>
        {VIDEO_SRC ? (
          <video className="hero-video" controls src={VIDEO_SRC}>
            <track kind="captions" />
          </video>
        ) : null}
        <div className="hero-actions">
          <button type="button" className="btn primary" onClick={onStart}>
            Start the 2035 Decisions
          </button>
          <button type="button" className="btn secondary" onClick={onFree}>
            Jump straight to Free Play
          </button>
        </div>
      </div>
    </section>
  );
}
