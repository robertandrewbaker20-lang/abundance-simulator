import { PageFrame } from "@/components/PageFrame";
import { GLOSSARY, LEARN_MODULES } from "@/content/learn";

export default function LearnPage() {
  return (
    <PageFrame title="Learn the Basics" lede="Short modules on how this illustration thinks. Nothing here is required before you play.">
      {LEARN_MODULES.map((module) => (
        <section key={module.title} className="learn-module">
          <h2>{module.title}</h2>
          {module.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>
      ))}
      <section className="learn-module">
        <h2>Glossary</h2>
        <dl className="glossary">
          {GLOSSARY.map((entry) => (
            <div key={entry.term}>
              <dt>{entry.term}</dt>
              <dd>{entry.meaning}</dd>
            </div>
          ))}
        </dl>
      </section>
    </PageFrame>
  );
}
