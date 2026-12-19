import { PageFrame } from "@/components/PageFrame";
import { REFERENCE_GROUPS } from "@/content/references";

export default function ReferencesPage() {
  return (
    <PageFrame
      title="References"
      lede="The public sources behind the simulator, the myth-busters, and the household baselines."
    >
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
