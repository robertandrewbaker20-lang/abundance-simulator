import type { Metadata } from "next";
import Link from "next/link";
import { PageFrame } from "@/components/PageFrame";
import { MODEL_CHOICES, REFERENCE_GROUPS } from "@/content/references";

export const metadata: Metadata = {
  title: "References",
  description: "The public sources behind the simulator, and the numbers that are model choices.",
};

export default function ReferencesPage() {
  return (
    <PageFrame
      title="References"
      lede="The public sources behind the simulator, the claims, and the household baselines."
    >
      <p>
        References now live with the explanation on <Link href="/how-it-works">How It Works</Link>.
      </p>
      <section className="learn-module">
        <h2>Model choices</h2>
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
