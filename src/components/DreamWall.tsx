"use client";

import { useState } from "react";
import { DreamMotif } from "@/components/DreamMotif";
import { DREAM_BANNER, DREAMS, TRAILS, matchesTrail, type ExploreLink, type TrailId } from "@/content/explore";

export function DreamWall() {
  const [trail, setTrail] = useState<TrailId | "all">("all");
  const cards = DREAMS.filter((card) => matchesTrail(card.trails, trail));

  return (
    <div className="dream-wall">
      <div className="dream-sky" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <p className="dream-banner">{DREAM_BANNER}</p>
      <div className="trails" role="group" aria-label="Pick your rabbit hole">
        {TRAILS.map((item) => (
          <button key={item.id} type="button" aria-pressed={trail === item.id} onClick={() => setTrail(item.id)}>
            {item.label}
          </button>
        ))}
      </div>
      {cards.length === 0 ? (
        <p className="trail-empty">
          Nothing on this trail.{" "}
          <button type="button" className="text-button" onClick={() => setTrail("all")}>
            Show all
          </button>
        </p>
      ) : (
        <div className="dream-grid">
          {cards.map((card) => (
            <article key={card.id} className="dream-card">
              <DreamMotif id={card.id} />
              <div className="card-top">
                <h2>{card.title}</h2>
                <span className="speculation">Speculation & Optimism</span>
              </div>
              <p>
                <strong>The dream. </strong>
                {card.dream}
              </p>
              <p className="break-first">
                <strong>What has to break first. </strong>
                {card.breaks}
              </p>
              {card.links ? <SourceLinks links={card.links} /> : null}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

function SourceLinks({ links }: { links: ExploreLink[] }) {
  return (
    <p className="sources">
      {links.map((link) => (
        <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">
          {link.label}
        </a>
      ))}
    </p>
  );
}
