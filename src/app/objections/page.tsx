import type { Metadata } from "next";
import Link from "next/link";
import { PageFrame } from "@/components/PageFrame";

export const metadata: Metadata = {
  title: "Strongest objections",
  description: "The strongest objections to this illustration model, and what the model does and does not claim.",
};

const OBJECTIONS = [
  {
    title: "A score cannot describe a country.",
    answer:
      "Agreed. The Abundance Score is a teaching number from -100 to +100. It moves one imagined city. It is not a forecast and not a ranking of real policy.",
  },
  {
    title: "The starting numbers look more precise than they are.",
    answer:
      "Some starts are sourced, such as the household basket. Others, including robot adoption at 10%, buildout at 30, and health at 20, are model choices. How It Works lists them separately.",
  },
  {
    title: "The funding gap should punish the score.",
    answer:
      "The gap is shown so the cost is visible. It does not lower the score. A future can look bright on the score and still have a large unpaid gap.",
  },
  {
    title: "The model ignores jobs, wages, and taxes.",
    answer:
      "Yes. It leaves out wages, jobs, taxes, and existing benefits. Those omissions are listed on How It Works. The floor is a sharing rule inside the illustration, not a full budget.",
  },
  {
    title: "Cash trials do not prove a national floor.",
    answer:
      "The Finland, Stockton, and Kenya results are linked and described on their own terms. The model does not copy any one trial.",
  },
  {
    title: "Solar cost and new capacity do not prove a whole grid.",
    answer:
      "The claims page says that directly. Cheaper solar and a large share of new capacity are sourced. Carrying a whole grid still depends on storage, wires, and backup.",
  },
];

export default function ObjectionsPage() {
  return (
    <PageFrame title="Strongest objections" lede="The hard questions, and the limited answer this model can give.">
      <p>
        <Link href="/how-it-works">Back to How It Works</Link>
      </p>
      {OBJECTIONS.map((item) => (
        <section key={item.title} className="learn-module">
          <h2>{item.title}</h2>
          <p>{item.answer}</p>
        </section>
      ))}
    </PageFrame>
  );
}
