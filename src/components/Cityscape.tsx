import type { CSSProperties } from "react";

type SceneKind = "dystopia" | "present" | "abundance";

function sceneName(morph: number): "dystopia" | "present" | "abundance" {
  if (morph < 0.35) return "dystopia";
  if (morph > 0.7) return "abundance";
  return "present";
}

export function Cityscape({ morph }: { morph: number }) {
  const style = { "--morph": morph } as CSSProperties;
  return (
    <div
      className="cityscape"
      style={style}
      data-scene={sceneName(morph)}
      aria-hidden="true"
    >
      <div className="blend low">
        <Scene kind="dystopia" />
        <Scene kind="present" top />
      </div>
      <div className="blend high">
        <Scene kind="present" />
        <Scene kind="abundance" top />
      </div>
    </div>
  );
}

function Scene({ kind, top = false }: { kind: SceneKind; top?: boolean }) {
  return (
    <svg
      className={top ? "scene top" : "scene"}
      viewBox="0 0 1200 640"
      preserveAspectRatio="xMidYMax slice"
    >
      {kind === "dystopia" ? <Dystopia /> : null}
      {kind === "present" ? <Present /> : null}
      {kind === "abundance" ? <Abundance /> : null}
    </svg>
  );
}

function Dystopia() {
  return (
    <g>
      <defs>
        <linearGradient id="sky-dy" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#12161c" />
          <stop offset="55%" stopColor="#2a2826" />
          <stop offset="100%" stopColor="#4a3b32" />
        </linearGradient>
      </defs>
      <rect width="1200" height="640" fill="url(#sky-dy)" />
      <circle cx="860" cy="150" r="54" fill="#6a4030" opacity="0.55" />
      <ellipse cx="280" cy="120" rx="160" ry="28" fill="#3a332e" opacity="0.7" />
      <ellipse cx="720" cy="90" rx="220" ry="26" fill="#2c2926" opacity="0.8" />
      <g fill="#1a1d22" stroke="#2c3138" strokeWidth="2">
        <path d="M40 470 L40 250 L90 230 L110 300 L150 180 L190 310 L210 220 L260 470 Z" />
        <path d="M280 470 L300 160 L340 160 L345 250 L390 120 L430 260 L450 200 L500 470 Z" />
        <path d="M540 470 L560 210 L600 190 L640 280 L690 140 L720 240 L760 200 L820 470 Z" />
        <path d="M860 470 L880 240 L930 220 L960 300 L1010 170 L1060 280 L1100 230 L1160 470 Z" />
      </g>
      <g fill="#8a2a22">
        <rect x="70" y="280" width="10" height="16" />
        <rect x="360" y="200" width="8" height="14" />
        <rect x="700" y="220" width="12" height="18" />
        <rect x="980" y="260" width="9" height="14" />
      </g>
      <g stroke="#5c4030" strokeWidth="3" fill="none" opacity="0.7">
        <path d="M0 250 C 80 270, 140 230, 220 255" />
        <path d="M220 255 C 300 280, 380 240, 460 265" />
        <circle cx="220" cy="255" r="3" fill="#5c4030" />
        <circle cx="460" cy="265" r="3" fill="#5c4030" />
      </g>
      <rect x="0" y="470" width="1200" height="170" fill="#141414" />
      <rect x="0" y="500" width="1200" height="8" fill="#2a241c" />
      <g>
        <rect x="30" y="512" width="78" height="28" rx="3" fill="#2a2e33" />
        <rect x="100" y="516" width="70" height="26" rx="3" fill="#3a3030" />
        <rect x="164" y="510" width="90" height="30" rx="3" fill="#24282d" />
        <rect x="248" y="514" width="74" height="28" rx="3" fill="#3a2a28" />
        <rect x="316" y="512" width="82" height="28" rx="3" fill="#2c3036" />
        <rect x="392" y="516" width="68" height="26" rx="3" fill="#3d2c2c" />
        <rect x="454" y="510" width="96" height="32" rx="3" fill="#262a30" />
        <rect x="544" y="514" width="72" height="28" rx="3" fill="#332826" />
        <rect x="610" y="512" width="84" height="28" rx="3" fill="#2a2e33" />
        <rect x="688" y="516" width="70" height="26" rx="3" fill="#3a3030" />
        <rect x="752" y="510" width="92" height="32" rx="3" fill="#24282d" />
        <rect x="838" y="514" width="76" height="28" rx="3" fill="#2c3036" />
        <rect x="908" y="512" width="80" height="28" rx="3" fill="#3a2a28" />
        <rect x="982" y="516" width="70" height="26" rx="3" fill="#262a30" />
        <rect x="1046" y="512" width="86" height="30" rx="3" fill="#2a2e33" />
        <rect x="1126" y="514" width="70" height="28" rx="3" fill="#332826" />
      </g>
      <g fill="#ff3b2f">
        <circle cx="36" cy="524" r="3" />
        <circle cx="170" cy="522" r="3" />
        <circle cx="460" cy="522" r="3" />
        <circle cx="758" cy="522" r="3" />
        <circle cx="1052" cy="524" r="3" />
      </g>
      <g fill="#ffb000">
        <circle cx="190" cy="430" r="5" />
        <circle cx="640" cy="400" r="4" />
        <circle cx="1020" cy="420" r="5" />
      </g>
    </g>
  );
}

function Present() {
  return (
    <g>
      <defs>
        <linearGradient id="sky-pr" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8ea4b8" />
          <stop offset="100%" stopColor="#d5dde6" />
        </linearGradient>
      </defs>
      <rect width="1200" height="640" fill="url(#sky-pr)" />
      <circle cx="980" cy="120" r="42" fill="#f3e6c4" />
      <g fill="#7d8b99">
        <rect x="70" y="250" width="90" height="230" />
        <rect x="180" y="300" width="120" height="180" />
        <rect x="320" y="220" width="70" height="260" />
        <rect x="410" y="280" width="140" height="200" />
        <rect x="570" y="240" width="100" height="240" />
        <rect x="690" y="310" width="150" height="170" />
        <rect x="860" y="260" width="80" height="220" />
        <rect x="960" y="200" width="110" height="280" />
        <rect x="1090" y="300" width="80" height="180" />
      </g>
      <g fill="#c9d3dc">
        <rect x="82" y="270" width="16" height="12" />
        <rect x="108" y="270" width="16" height="12" />
        <rect x="82" y="300" width="16" height="12" />
        <rect x="108" y="300" width="16" height="12" />
        <rect x="340" y="250" width="14" height="12" />
        <rect x="360" y="250" width="14" height="12" />
        <rect x="340" y="280" width="14" height="12" />
        <rect x="590" y="270" width="16" height="12" />
        <rect x="616" y="270" width="16" height="12" />
        <rect x="980" y="230" width="16" height="12" />
        <rect x="1006" y="230" width="16" height="12" />
        <rect x="980" y="260" width="16" height="12" />
      </g>
      <g stroke="#4d5966" strokeWidth="3">
        <line x1="40" y1="470" x2="40" y2="210" />
        <line x1="40" y1="230" x2="250" y2="250" />
        <line x1="250" y1="470" x2="250" y2="250" />
        <line x1="250" y1="250" x2="520" y2="230" />
        <line x1="520" y1="470" x2="520" y2="230" />
        <line x1="520" y1="230" x2="800" y2="260" />
        <line x1="800" y1="470" x2="800" y2="260" />
        <line x1="800" y1="260" x2="1120" y2="240" />
        <line x1="1120" y1="470" x2="1120" y2="240" />
      </g>
      <rect x="0" y="470" width="1200" height="170" fill="#5c656e" />
      <rect x="0" y="512" width="1200" height="14" fill="#d8c56a" />
      <g>
        <rect x="40" y="520" width="86" height="30" rx="4" fill="#b23b3b" />
        <circle cx="62" cy="550" r="8" fill="#1d232a" />
        <circle cx="104" cy="550" r="8" fill="#1d232a" />
        <rect x="160" y="526" width="70" height="26" rx="4" fill="#d9dde2" />
        <rect x="260" y="518" width="120" height="36" rx="4" fill="#e1b23a" />
        <rect x="420" y="524" width="78" height="28" rx="4" fill="#2f5f93" />
        <rect x="530" y="528" width="64" height="24" rx="4" fill="#6d7380" />
        <rect x="640" y="522" width="90" height="30" rx="4" fill="#9a3d3d" />
        <rect x="770" y="526" width="72" height="26" rx="4" fill="#d9dde2" />
        <rect x="880" y="520" width="100" height="32" rx="4" fill="#2c6b4f" />
        <rect x="1020" y="524" width="80" height="28" rx="4" fill="#35527a" />
      </g>
      <g fill="#2f6a3a">
        <circle cx="150" cy="455" r="16" />
        <rect x="146" y="455" width="8" height="18" fill="#6a5338" />
        <circle cx="740" cy="450" r="18" />
        <rect x="736" y="450" width="8" height="22" fill="#6a5338" />
      </g>
    </g>
  );
}

function Abundance() {
  return (
    <g>
      <defs>
        <linearGradient id="sky-ab" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f6d98a" />
          <stop offset="48%" stopColor="#f3e7c2" />
          <stop offset="100%" stopColor="#8fd0b0" />
        </linearGradient>
        <radialGradient id="sun-ab" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff4c8" />
          <stop offset="100%" stopColor="#f0c14d" />
        </radialGradient>
      </defs>
      <rect width="1200" height="640" fill="url(#sky-ab)" />
      <g stroke="#e7c56a" strokeWidth="8" opacity="0.55">
        <line x1="600" y1="150" x2="600" y2="20" />
        <line x1="600" y1="150" x2="760" y2="40" />
        <line x1="600" y1="150" x2="440" y2="40" />
        <line x1="600" y1="150" x2="860" y2="110" />
        <line x1="600" y1="150" x2="340" y2="110" />
        <line x1="600" y1="150" x2="900" y2="190" />
        <line x1="600" y1="150" x2="300" y2="190" />
      </g>
      <circle cx="600" cy="168" r="58" fill="url(#sun-ab)" />
      <g>
        <path d="M80 470 L110 280 L140 280 L150 220 L190 220 L200 160 L230 160 L250 220 L290 220 L310 300 L360 300 L390 470 Z" fill="#f4e7c4" stroke="#0f6b4c" strokeWidth="3" />
        <path d="M400 470 L430 250 L470 250 L490 180 L530 180 L560 120 L590 180 L630 180 L650 250 L700 250 L730 470 Z" fill="#0e6a4c" />
        <path d="M430 250 H700" stroke="#e7c56a" strokeWidth="4" />
        <path d="M490 180 H630" stroke="#e7c56a" strokeWidth="4" />
        <path d="M760 470 L790 240 L860 240 L880 170 L960 170 L990 240 L1060 240 L1100 470 Z" fill="#f7edd2" stroke="#146b4e" strokeWidth="3" />
        <g fill="#16302a">
          <path d="M800 240 l20 -16 h220 l20 16 z" />
          <path d="M830 224 l16 -12 h150 l16 12 z" />
        </g>
        <rect x="900" y="300" width="70" height="50" fill="#0b3d30" stroke="#e7c56a" strokeWidth="3" />
        <circle cx="935" cy="325" r="10" fill="#e7c56a" />
      </g>
      <g fill="#fff8e4">
        <rect x="160" y="250" width="14" height="22" />
        <rect x="200" y="190" width="14" height="22" />
        <rect x="520" y="210" width="16" height="28" />
        <rect x="560" y="210" width="16" height="28" />
        <rect x="820" y="280" width="14" height="22" />
        <rect x="860" y="200" width="14" height="22" />
        <rect x="980" y="280" width="14" height="22" />
      </g>
      <rect x="0" y="470" width="1200" height="170" fill="#1f7a4e" />
      <rect x="80" y="500" width="1040" height="46" rx="23" fill="#e7c56a" />
      <g fill="#f7f1de" stroke="#0e3b32" strokeWidth="2">
        <rect x="140" y="508" width="110" height="28" rx="14" />
        <circle cx="164" cy="536" r="7" fill="#0e3b32" stroke="none" />
        <circle cx="226" cy="536" r="7" fill="#0e3b32" stroke="none" />
        <rect x="360" y="506" width="130" height="30" rx="15" />
        <rect x="620" y="508" width="120" height="28" rx="14" />
        <rect x="860" y="506" width="140" height="30" rx="15" />
      </g>
      <g>
        <circle cx="300" cy="430" r="22" fill="#2f8f62" />
        <rect x="294" y="430" width="12" height="40" rx="4" fill="#d8b56a" />
        <circle cx="760" cy="424" r="26" fill="#217a52" />
        <rect x="752" y="424" width="14" height="46" rx="4" fill="#d8b56a" />
        <circle cx="1080" cy="436" r="20" fill="#2f8f62" />
        <rect x="1074" y="436" width="12" height="34" rx="4" fill="#d8b56a" />
      </g>
      <g>
        <Robot x={250} y={500} />
        <Robot x={560} y={492} />
        <Robot x={990} y={498} />
      </g>
    </g>
  );
}

function Robot({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="0" y="10" width="28" height="22" rx="6" fill="#f4e7c4" stroke="#0e3b32" strokeWidth="2" />
      <circle cx="9" cy="20" r="2.5" fill="#0e6b4c" />
      <circle cx="19" cy="20" r="2.5" fill="#0e6b4c" />
      <rect x="10" y="0" width="8" height="12" rx="2" fill="#e7c56a" />
      <circle cx="14" cy="0" r="4" fill="#0e6b4c" />
      <rect x="4" y="32" width="6" height="10" rx="2" fill="#0e3b32" />
      <rect x="18" y="32" width="6" height="10" rx="2" fill="#0e3b32" />
    </g>
  );
}
