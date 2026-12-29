const MOTIFS: Record<string, string> = {
  "second-car": "M18 46h44l-4-12H24l-6 12zm6 4a4 4 0 1 0 0.1 0zm28 0a4 4 0 1 0 0.1 0zM28 28h20",
  "cheap-power": "M40 12v10M28 18l6 8M52 18l-6 8M22 40h36M30 40v16h20V40",
  aging: "M28 52V34c0-8 6-14 12-14s12 6 12 14v18M24 52h32M40 20v-6",
  tutor: "M22 24h36v28H22zM30 34h20M30 42h14",
  "starter-home": "M16 40 40 18l24 22v18H16zM34 58V42h12v16",
  weekends: "M18 46c8-16 36-16 44 0M24 46v10h32V46M40 22v8",
  "amodei-dream": "M40 14c10 8 16 16 16 26a16 16 0 1 1-32 0c0-10 6-18 16-26z",
  "space-trip": "M40 14l6 14 14 2-10 10 3 14-13-8-13 8 3-14-10-10 14-2z",
  "sketch-gift": "M22 46c8-18 18-24 28-18 6 4 4 14-4 16M48 28l10-8 6 8-12 8M24 52h32",
  "nineties-trail": "M16 50 30 28l10 12 8-16 16 26M22 50h36",
  "weather-model": "M28 40a12 12 0 0 1 22-6 10 10 0 0 1 4 18H30a10 10 0 0 1-2-12zM40 22v6",
  "kitchen-checkup": "M24 46h32v8H24zM30 46V30h20v16M36 22h8v8h-8z",
  "tending-garden": "M40 54V30M28 38c8 2 12-6 12-16 0 10 4 18 12 16M22 54h36M48 24c6 0 10 4 10 8",
  "self-repair": "M18 42 40 22l22 20v16H18zM34 58V44h12v14M40 30v8",
  "under-sea": "M16 28c8 8 16 8 24 0s16-8 24 0M20 42c6 4 12 4 18 0M40 36v16M32 52h16",
  "dinner-presence": "M22 48c0-10 8-16 18-16s18 6 18 16M28 28a6 6 0 1 0 0.1 0M46 26a5 5 0 1 0 0.1 0M18 52h44",
  "glass-roof": "M16 36 40 16l24 20M20 36h40v20H20zM28 44h8M44 44h8",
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
