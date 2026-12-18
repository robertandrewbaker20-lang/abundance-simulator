type Chip = { id: string; label: string };

export function Cityscape({
  morph,
  solar,
  robots,
  buildout,
  investment,
  workweek,
}: {
  morph: number;
  solar: number;
  robots: number;
  buildout: number;
  investment: number;
  workweek: number;
}) {
  const scene = morph < 0.35 ? "dystopia" : morph > 0.7 ? "abundance" : "present";
  const chips = milestoneChips({ solar, robots, buildout, investment, workweek });

  return (
    <div
      className="cityscape"
      style={{ ["--morph" as string]: morph }}
      data-scene={scene}
      aria-hidden="true"
    >
      {/* Static-export cover layers. next/image would wrap each one and fight object-fit stacking. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="layer layer-dy" src="/city/city-dystopia.jpg" alt="" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="layer layer-pr" src="/city/city-present.jpg" alt="" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="layer layer-ab" src="/city/city-abundance.jpg" alt="" />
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

function milestoneChips({
  solar,
  robots,
  buildout,
  investment,
  workweek,
}: {
  solar: number;
  robots: number;
  buildout: number;
  investment: number;
  workweek: number;
}): Chip[] {
  const chips: Chip[] = [];
  if (solar >= 60) chips.push({ id: "solar", label: "Solar Canopy" });
  if (robots >= 60) chips.push({ id: "robots", label: "Autonomous Transit" });
  if (buildout >= 65) chips.push({ id: "build", label: "Biophilic Housing" });
  if (investment >= 4) chips.push({ id: "invest", label: "Orbital Compute" });
  if (workweek <= 34) chips.push({ id: "park", label: "Park & Leisure" });
  return chips.slice(0, 4);
}
