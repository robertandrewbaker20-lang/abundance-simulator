type Chip = { id: string; label: string };
type Scene = "dystopia" | "present" | "abundance";

export function Cityscape({
  morph,
  bandId,
  solar,
  robots,
  buildout,
  investment,
  workweek,
  floor,
}: {
  morph: number;
  bandId: string;
  solar: number;
  robots: number;
  buildout: number;
  investment: number;
  workweek: number;
  floor: number;
}) {
  const scene: Scene = morph < 0.35 ? "dystopia" : morph > 0.7 ? "abundance" : "present";
  const chips = milestoneChips({ solar, robots, buildout, investment, workweek, floor, scene, bandId });

  return (
    <div
      className="cityscape"
      style={{ ["--morph" as string]: morph }}
      data-scene={scene}
      aria-hidden="true"
    >
      <ScenePicture scene="dystopia" className="layer layer-dy" priority={scene === "dystopia"} />
      <ScenePicture scene="present" className="layer layer-pr" priority={scene === "present"} />
      <ScenePicture scene="abundance" className="layer layer-ab" priority={scene === "abundance"} />
      <div className="city-vignette" />
      {chips.length > 0 ? (
        <ul className="milestone-hud">
          {chips.map((chip) => (
            <li key={chip.id} data-kind={chip.id}>
              <span className="dot" />
              {chip.label}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

function ScenePicture({
  scene,
  className,
  priority,
}: {
  scene: Scene;
  className: string;
  priority: boolean;
}) {
  const base = `/city/city-${scene}`;
  return (
    <picture className={className}>
      <source
        type="image/webp"
        srcSet={`${base}-768.webp 768w, ${base}.webp 1280w`}
        sizes="(max-width: 720px) 100vw, 60vw"
      />
      <img
        src={`${base}.webp`}
        alt=""
        decoding="async"
        fetchPriority={priority ? "high" : "low"}
      />
    </picture>
  );
}

function milestoneChips({
  solar,
  robots,
  buildout,
  investment,
  workweek,
  floor,
  scene,
  bandId,
}: {
  solar: number;
  robots: number;
  buildout: number;
  investment: number;
  workweek: number;
  floor: number;
  scene: Scene;
  bandId: string;
}): Chip[] {
  const stark = scene === "dystopia" || bandId === "dark" || bandId === "strained";
  if (stark) {
    const chips: Chip[] = [];
    if (buildout <= 30) chips.push({ id: "build", label: "Housing locked" });
    if (robots >= 60) {
      const share = floor < 500 ? " · unshared" : "";
      chips.push({ id: "robots", label: `Robots ${Math.round(robots)}%${share}` });
    }
    if (solar <= 25) chips.push({ id: "solar", label: "Smoggy grid" });
    else if (solar >= 60 && buildout < 50) chips.push({ id: "solar", label: "Grid bottleneck" });
    return chips.slice(0, 3);
  }

  const chips: Chip[] = [];
  if (solar >= 60) chips.push({ id: "solar", label: "Solar Canopy" });
  if (robots >= 60) chips.push({ id: "robots", label: "Autonomous Transit" });
  if (buildout >= 65) chips.push({ id: "build", label: "Biophilic Housing" });
  if (workweek <= 34) chips.push({ id: "park", label: "Park & Leisure" });
  if (investment >= 4) chips.push({ id: "invest", label: "Frontier R&D" });
  return chips.slice(0, scene === "abundance" ? 5 : 4);
}
