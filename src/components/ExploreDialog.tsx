"use client";

import { useEffect, useRef, useState, type MouseEvent, type RefObject } from "react";
import {
  BOOKS,
  BUILDER_GROUPS,
  BUILDER_INTRO,
  CREATORS,
  DREAM_BANNER,
  DREAMS,
  FICTION,
  MATURITY,
  TRAILS,
  matchesTrail,
  tabCount,
  type ExploreLink,
  type ExploreTabId,
  type TrailId,
} from "@/content/explore";

const TABS: { id: ExploreTabId; label: string }[] = [
  { id: "real", label: "What's Already Real" },
  { id: "read", label: "Read & Watch" },
  { id: "fiction", label: "Sci-Fi That Stretches the Brain" },
  { id: "dream", label: "The Dream Wall" },
];

export function ExploreDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [tab, setTab] = useState<ExploreTabId>("real");
  const [trail, setTrail] = useState<TrailId | "all">("all");
  useDialog(ref, open);

  useEffect(() => {
    if (!open) {
      setTab("real");
      setTrail("all");
    }
  }, [open]);

  return (
    <dialog ref={ref} className="sheet" aria-labelledby="explore-title" onClose={onClose} onClick={closeOnBackdrop(onClose)}>
      <header className="sheet-head">
        <h2 id="explore-title">Explore</h2>
        <button type="button" className="btn secondary" onClick={onClose}>
          Close
        </button>
      </header>
      <div className="sheet-body">
        <p className="lede">
          A shelf of what is already real, what is worth reading, and what is still a dream. The first tab is 2026
          evidence. The Dream Wall is labeled speculation.
        </p>
        <div className="trails" role="group" aria-label="Pick your rabbit hole">
          {TRAILS.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={trail === item.id}
              onClick={() => setTrail(item.id)}
            >
              {item.label}
            </button>
          ))}
          {trail !== "all" ? (
            <button type="button" className="btn secondary" onClick={() => setTrail("all")}>
              Show all
            </button>
          ) : null}
        </div>
        <div className="explore-tabs" role="tablist" aria-label="Explore sections">
          {TABS.map((item) => {
            const count = tabCount(item.id, trail);
            const name = trail === "all" ? item.label : `${item.label} (${count})`;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                id={`explore-tab-${item.id}`}
                aria-selected={tab === item.id}
                aria-controls={`explore-panel-${item.id}`}
                onClick={() => setTab(item.id)}
              >
                {name}
              </button>
            );
          })}
        </div>
        <div
          role="tabpanel"
          id={`explore-panel-${tab}`}
          aria-labelledby={`explore-tab-${tab}`}
          className="explore-panel"
        >
          {tab === "real" ? <RealPanel trail={trail} onReset={() => setTrail("all")} /> : null}
          {tab === "read" ? <ReadPanel trail={trail} onReset={() => setTrail("all")} /> : null}
          {tab === "fiction" ? <FictionPanel trail={trail} onReset={() => setTrail("all")} /> : null}
          {tab === "dream" ? <DreamPanel trail={trail} onReset={() => setTrail("all")} /> : null}
        </div>
      </div>
    </dialog>
  );
}

function RealPanel({ trail, onReset }: { trail: TrailId | "all"; onReset: () => void }) {
  const groups = BUILDER_GROUPS.map((group) => ({
    ...group,
    cards: group.cards.filter((card) => matchesTrail(card.trails, trail)),
  })).filter((group) => group.cards.length > 0);
  if (groups.length === 0) return <EmptyTrail onReset={onReset} />;
  return (
    <>
      <p>{BUILDER_INTRO}</p>
      {groups.map((group) => (
        <section key={group.title} className="explore-group">
          <h3>{group.title}</h3>
          {group.intro ? <p>{group.intro}</p> : null}
          <div className="explore-grid">
            {group.cards.map((card) => (
              <article key={card.id} className="explore-card">
                <div className="card-top">
                  <h3>{card.title}</h3>
                  <span className={`maturity maturity-${card.maturity}`}>{MATURITY[card.maturity]}</span>
                </div>
                {card.what ? (
                  <p>
                    <strong>What it is. </strong>
                    {card.what}
                  </p>
                ) : null}
                <p>
                  <strong>Where it stands. </strong>
                  {card.stands}
                </p>
                <p>
                  <strong>Honest caveat. </strong>
                  {card.caveat}
                </p>
                {card.why ? (
                  <p>
                    <strong>Why it matters to a family. </strong>
                    {card.why}
                  </p>
                ) : null}
                <SourceLinks links={card.links} />
              </article>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}

function ReadPanel({ trail, onReset }: { trail: TrailId | "all"; onReset: () => void }) {
  const books = BOOKS.filter((card) => matchesTrail(card.trails, trail));
  const creators = CREATORS.filter((card) => matchesTrail(card.trails, trail));
  if (books.length === 0 && creators.length === 0) return <EmptyTrail onReset={onReset} />;
  return (
    <>
      {books.length > 0 ? (
        <section className="explore-group">
          <h3>Non-fiction books</h3>
          <p>Two of these books share the title Abundance. The authors are on each card so they stay distinct.</p>
          <div className="explore-grid">
            {books.map((card) => (
              <article key={card.id} className="explore-card">
                <h3>{card.title}</h3>
                <p className="card-meta">{card.meta}</p>
                <p>{card.why}</p>
                <SourceLinks links={card.links} />
              </article>
            ))}
          </div>
        </section>
      ) : null}
      {creators.length > 0 ? (
        <section className="explore-group">
          <h3>Creators to follow</h3>
          <div className="explore-grid">
            {creators.map((card) => (
              <article key={card.id} className="explore-card">
                <h3>{card.title}</h3>
                <p className="card-meta">{card.meta}</p>
                <p>{card.why}</p>
                <SourceLinks links={card.links} />
              </article>
            ))}
          </div>
        </section>
      ) : null}
    </>
  );
}

function FictionPanel({ trail, onReset }: { trail: TrailId | "all"; onReset: () => void }) {
  const cards = FICTION.filter((card) => matchesTrail(card.trails, trail));
  if (cards.length === 0) return <EmptyTrail onReset={onReset} />;
  return (
    <div className="explore-grid">
      {cards.map((card) => (
        <article key={card.id} className="explore-card">
          <h3>{card.title}</h3>
          <p className="card-meta">{card.meta}</p>
          <p>
            <strong>The world it imagines. </strong>
            {card.world}
          </p>
          <p>
            <strong>The question it leaves you with. </strong>
            {card.question}
          </p>
          <SourceLinks links={card.links} />
        </article>
      ))}
    </div>
  );
}

function DreamPanel({ trail, onReset }: { trail: TrailId | "all"; onReset: () => void }) {
  const cards = DREAMS.filter((card) => matchesTrail(card.trails, trail));
  return (
    <>
      <p className="dream-banner">{DREAM_BANNER}</p>
      {cards.length === 0 ? (
        <EmptyTrail onReset={onReset} />
      ) : (
        <div className="explore-grid">
          {cards.map((card) => (
            <article key={card.id} className="explore-card">
              <div className="card-top">
                <h3>{card.title}</h3>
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
            </article>
          ))}
        </div>
      )}
    </>
  );
}

function EmptyTrail({ onReset }: { onReset: () => void }) {
  return (
    <p className="trail-empty">
      Nothing on this trail in this tab.{" "}
      <button type="button" className="text-button" onClick={onReset}>
        Show all
      </button>
    </p>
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

function closeOnBackdrop(onClose: () => void) {
  return (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) onClose();
  };
}

function useDialog(ref: RefObject<HTMLDialogElement | null>, open: boolean) {
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open, ref]);
}
