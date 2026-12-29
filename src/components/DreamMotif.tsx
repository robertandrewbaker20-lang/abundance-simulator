const MOTIFS: Record<string, string> = {
  "second-car": "M18 46h44l-4-12H24l-6 12zm6 4a4 4 0 1 0 0.1 0zm28 0a4 4 0 1 0 0.1 0zM28 28h20",
  "cheap-power": "M40 12v10M28 18l6 8M52 18l-6 8M22 40h36M30 40v16h20V40",
  aging: "M28 52V34c0-8 6-14 12-14s12 6 12 14v18M24 52h32M40 20v-6",
  tutor: "M22 24h36v28H22zM30 34h20M30 42h14",
  "starter-home": "M16 40 40 18l24 22v18H16zM34 58V42h12v16",
  weekends: "M18 46c8-16 36-16 44 0M24 46v10h32V46M40 22v8",
  "amodei-dream": "M40 14c10 8 16 16 16 26a16 16 0 1 1-32 0c0-10 6-18 16-26z",
  "moon-road": "M46 18a16 16 0 1 0 8 28 14 14 0 1 1-8-28zM18 50c10-4 18-4 28 0",
  "deep-heat": "M40 54c10 0 16-8 16-16 0-12-16-24-16-24S24 26 24 38c0 8 6 16 16 16z",
  "long-record": "M24 18h32v40H24zM32 28h16M32 36h16M32 44h10",
  "clean-heat": "M22 50h36M28 50V30l12-10 12 10v20M34 38h12",
  "near-greens": "M40 54V28M28 36c8 0 12-8 12-16 0 8 4 16 12 16M22 54h36",
  "sea-water": "M16 40c6-6 12-6 18 0s12 6 18 0 12-6 18 0M16 50c6-6 12-6 18 0s12 6 18 0 12-6 18 0",
  exascale: "M22 22h36v12H22zM22 40h36v12H22zM30 28h4M30 46h4",
  "walk-to-store": "M18 52h44M26 52V34h10v18M44 52V28h12v24M32 28a4 4 0 1 0 0.1 0",
  "morning-train": "M18 28h44v22H18zM24 50v6M56 50v6M26 36h10M44 36h10",
  "air-capture": "M40 16c12 0 20 8 20 18H20c0-10 8-18 20-18zM32 42h16v14H32z",
};

export function DreamMotif({ id }: { id: string }) {
  const path = MOTIFS[id] ?? MOTIFS["cheap-power"];
  return (
    <svg className="dream-motif" viewBox="0 0 80 68" aria-hidden="true">
      <rect x="1" y="1" width="78" height="66" rx="16" />
      <path d={path} />
    </svg>
  );
}
