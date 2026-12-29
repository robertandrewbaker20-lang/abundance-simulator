import type { Metadata } from "next";
import Link from "next/link";
import { PageFrame } from "@/components/PageFrame";
import { GLOSSARY, LEARN_MODULES, LEARN_MODULES_ADDED } from "@/content/learn";

export const metadata: Metadata = {
  title: "Learn",
  description: "How the model works, in plain terms. You don't need any of it to play.",
};

export default function LearnPage() {
  return (
    <PageFrame title="Learn the Basics" lede="How the model works, in plain terms. You don't need any of it to play.">
      <p>
        Learn and References now live together on <Link href="/how-it-works">How It Works</Link>.
      </p>
      {[...LEARN_MODULES, ...LEARN_MODULES_ADDED].map((module) => (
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
