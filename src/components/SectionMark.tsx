const MARKS: Record<string, string> = {
  claim: "M18 40h28M24 28h16M22 50h20",
  model: "M16 46h32M20 46V28h8v18M32 46V20h8v26M44 46V32h8v14",
  note: "M20 18h24v32H20zM26 28h12M26 36h12M26 44h8",
  compare: "M18 22h12v28H18zM34 30h12v20H34z",
  home: "M16 36 32 20l16 16v16H16z",
};

export function SectionMark({ kind }: { kind: keyof typeof MARKS | string }) {
  const path = MARKS[kind] ?? MARKS.note;
  return (
    <svg className="section-mark" viewBox="0 0 64 64" aria-hidden="true">
      <rect x="2" y="2" width="60" height="60" rx="16" />
      <path d={path} />
    </svg>
  );
}
