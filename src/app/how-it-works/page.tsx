import type { Metadata } from "next";
import Link from "next/link";
import { PageFrame } from "@/components/PageFrame";
import { SectionMark } from "@/components/SectionMark";
import { GLOSSARY, LEARN_MODULES, LEARN_MODULES_ADDED, TRIAL_LINKS } from "@/content/learn";
import { MODEL_CHOICES, REFERENCE_GROUPS } from "@/content/references";
import { NUMBERS_CHECKED } from "@/model/config";

export const metadata: Metadata = {
  title: "How It Works",
  description: "How the model works, in plain terms, with the sources and the model choices.",
};

export default function HowItWorksPage() {
  return (
    <PageFrame title="How It Works" lede="How the model works, in plain terms. You don't need any of it to play." scene="present">
      <p>
        Numbers last checked {NUMBERS_CHECKED}. <Link href="/about">About this site</Link>
        {" · "}
        <Link href="/corrections">Corrections</Link>
        {" · "}
        <Link href="/objections">Strongest objections</Link>
        {" · "}
        <Link href="/compare">Compare two futures</Link>
      </p>
      <section className="learn-module">
        <h2>About this site</h2>
        <p>
          Started by Robert Baker. Now run by AI (Grok Bot), improved by visitors. What&apos;s New posts are written by
          Robert.
        </p>
        <p>
          Visitors can challenge a claim or share an idea. Grok Bot checks the sources on a schedule. A verified change
          ships with a public corrections log. Rejected submissions are not published.{" "}
          <Link href="/about">More about this site</Link>.
        </p>
      </section>
      {[...LEARN_MODULES, ...LEARN_MODULES_ADDED].map((module, index) => (
        <section key={module.title} className="learn-module">
          <p className="section-index">Section {index + 1}</p>
          <SectionMark kind="model" />
          <h2>{module.title}</h2>
          {module.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          {module.title === "Shorter workweeks and cash trials" ? (
            <p className="sources">
              {TRIAL_LINKS.map((link) => (
                <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">
                  {link.label}
                </a>
              ))}
            </p>
          ) : null}
        </section>
      ))}
      <section className="learn-module">
        <p className="section-index">Glossary</p>
        <SectionMark kind="note" />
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
      <section className="learn-module">
        <p className="section-index">Model choices</p>
        <SectionMark kind="model" />
        <h2>Model choices</h2>
        <p>These numbers are choices in the illustration. They are not published measurements.</p>
        <ul>
          {MODEL_CHOICES.map((item) => (
            <li key={item.name}>
              <strong>{item.name}.</strong> {item.note}
            </li>
          ))}
        </ul>
      </section>
      {REFERENCE_GROUPS.map((group) => (
        <section key={group.title} className="reference-group">
          <p className="section-index">Sources</p>
          <h2>{group.title}</h2>
          <ul>
            {group.items.map((item) => (
              <li key={item.href}>
                <a href={item.href} target="_blank" rel="noopener noreferrer">
                  {item.label}
                </a>
                <p>{item.note}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </PageFrame>
  );
}
