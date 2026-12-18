import { useEffect, useRef, type MouseEvent, type RefObject } from "react";
import { GLOSSARY, LEARN_MODULES, MYTHS } from "@/content/learn";

export function LearnDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useDialog(ref, open);

  return (
    <dialog ref={ref} className="sheet" aria-labelledby="learn-title" onClose={onClose} onClick={closeOnBackdrop(onClose)}>
      <header className="sheet-head">
        <h2 id="learn-title">Learn the Basics</h2>
        <button type="button" className="btn secondary" onClick={onClose}>
          Close
        </button>
      </header>
      <div className="sheet-body">
        <p className="lede">
          Six short modules on how this illustration thinks. Nothing here is required before you play.
        </p>
        {LEARN_MODULES.map((module) => (
          <section key={module.title} className="learn-module">
            <h3>{module.title}</h3>
            {module.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>
        ))}
        <section className="learn-module">
          <h3>Glossary</h3>
          <dl className="glossary">
            {GLOSSARY.map((entry) => (
              <div key={entry.term}>
                <dt>{entry.term}</dt>
                <dd>{entry.meaning}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </dialog>
  );
}

export function MythDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useDialog(ref, open);

  return (
    <dialog ref={ref} className="sheet" aria-labelledby="myth-title" onClose={onClose} onClick={closeOnBackdrop(onClose)}>
      <header className="sheet-head">
        <h2 id="myth-title">Myth-Busters</h2>
        <button type="button" className="btn secondary" onClick={onClose}>
          Close
        </button>
      </header>
      <div className="sheet-body">
        <p className="lede">Six claims, with what is true, the real concern, and a source. Numbers are only the ones already checked.</p>
        <div className="myth-grid">
          {MYTHS.map((card) => (
            <article key={card.id} className="myth-card">
              <h3>{card.myth}</h3>
              <p>
                <strong>What&apos;s true. </strong>
                {card.truth}
              </p>
              {card.hopeful ? (
                <p>
                  <strong>The hopeful side. </strong>
                  {card.hopeful}
                </p>
              ) : null}
              <p>
                <strong>The real concern. </strong>
                {card.concern}
              </p>
              {card.placeholder ? <p className="placeholder">{card.placeholder}</p> : null}
              <p className="sources">
                {card.sources.map((source) => (
                  <a key={source.href} href={source.href} target="_blank" rel="noreferrer">
                    {source.label}
                  </a>
                ))}
              </p>
            </article>
          ))}
        </div>
      </div>
    </dialog>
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
