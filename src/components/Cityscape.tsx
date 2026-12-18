import type { CSSProperties } from "react";
import { SLIDERS, type SliderKey } from "@/model/config";

function sceneName(morph: number): "dystopia" | "present" | "abundance" {
  if (morph < 0.35) return "dystopia";
  if (morph > 0.7) return "abundance";
  return "present";
}

function unit(key: SliderKey, value: number): number {
  const slider = SLIDERS.find((item) => item.key === key);
  if (!slider || slider.max === slider.min) return 0;
  return Math.min(1, Math.max(0, (value - slider.min) / (slider.max - slider.min)));
}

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
  const style = {
    "--morph": morph,
    "--solar": unit("solar", solar),
    "--robots": unit("robots", robots),
    "--buildout": unit("buildout", buildout),
    "--invest": unit("investment", investment),
    "--leisure": 1 - unit("workweek", workweek),
  } as CSSProperties;

  return (
    <div className="cityscape" style={style} data-scene={sceneName(morph)} aria-hidden="true">
      <svg className="layer layer-dy" viewBox="0 0 1200 640" preserveAspectRatio="xMidYMid meet">
        <Dystopia />
      </svg>
      <svg className="layer layer-pr" viewBox="0 0 1200 640" preserveAspectRatio="xMidYMid meet">
        <Present />
      </svg>
      <svg className="layer layer-ab" viewBox="0 0 1200 640" preserveAspectRatio="xMidYMid meet">
        <Abundance />
      </svg>
      <svg className="layer layer-details" viewBox="0 0 1200 640" preserveAspectRatio="xMidYMid meet">
        <Details />
      </svg>
    </div>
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
      <circle cx="860" cy="168" r="48" fill="#6a4030" opacity="0.55" />
      <ellipse cx="280" cy="150" rx="160" ry="26" fill="#3a332e" opacity="0.7" />
      <ellipse cx="720" cy="130" rx="220" ry="24" fill="#2c2926" opacity="0.8" />
      <g fill="#1a1d22" stroke="#2c3138" strokeWidth="2">
        <path d="M40 470 L40 280 L90 260 L110 320 L150 210 L190 330 L210 250 L260 470 Z" />
        <path d="M280 470 L300 190 L340 190 L345 270 L390 160 L430 280 L450 230 L500 470 Z" />
        <path d="M540 470 L560 240 L600 220 L640 300 L690 180 L720 260 L760 230 L820 470 Z" />
        <path d="M860 470 L880 260 L930 240 L960 320 L1010 200 L1060 300 L1100 250 L1160 470 Z" />
      </g>
      <g fill="#8a2a22">
        <rect x="70" y="300" width="10" height="16" />
        <rect x="360" y="230" width="8" height="14" />
        <rect x="700" y="250" width="12" height="18" />
        <rect x="980" y="280" width="9" height="14" />
      </g>
      <g stroke="#5c4030" strokeWidth="3" fill="none" opacity="0.7">
        <path d="M0 280 C 80 300, 140 260, 220 285" />
        <path d="M220 285 C 300 310, 380 270, 460 295" />
        <circle cx="220" cy="285" r="3" fill="#5c4030" />
        <circle cx="460" cy="295" r="3" fill="#5c4030" />
      </g>
      <rect x="0" y="470" width="1200" height="170" fill="#141414" />
      <rect x="0" y="500" width="1200" height="8" fill="#2a241c" />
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
      <circle cx="980" cy="150" r="40" fill="#f3e6c4" />
      <g fill="#7d8b99">
        <rect x="70" y="270" width="90" height="200" />
        <rect x="180" y="310" width="120" height="160" />
        <rect x="320" y="240" width="70" height="230" />
        <rect x="410" y="290" width="140" height="180" />
        <rect x="570" y="250" width="100" height="220" />
        <rect x="690" y="320" width="150" height="150" />
        <rect x="860" y="270" width="80" height="200" />
        <rect x="960" y="220" width="110" height="250" />
        <rect x="1090" y="310" width="80" height="160" />
      </g>
      <g fill="#c9d3dc">
        <rect x="82" y="290" width="16" height="12" />
        <rect x="108" y="290" width="16" height="12" />
        <rect x="340" y="270" width="14" height="12" />
        <rect x="360" y="270" width="14" height="12" />
        <rect x="590" y="280" width="16" height="12" />
        <rect x="980" y="250" width="16" height="12" />
        <rect x="1006" y="250" width="16" height="12" />
      </g>
      <g stroke="#4d5966" strokeWidth="3">
        <line x1="40" y1="470" x2="40" y2="230" />
        <line x1="40" y1="250" x2="250" y2="270" />
        <line x1="250" y1="470" x2="250" y2="270" />
        <line x1="250" y1="270" x2="520" y2="250" />
        <line x1="520" y1="470" x2="520" y2="250" />
        <line x1="520" y1="250" x2="800" y2="280" />
        <line x1="800" y1="470" x2="800" y2="280" />
        <line x1="800" y1="280" x2="1120" y2="260" />
        <line x1="1120" y1="470" x2="1120" y2="260" />
      </g>
      <rect x="0" y="470" width="1200" height="170" fill="#5c656e" />
      <rect x="0" y="512" width="1200" height="14" fill="#d8c56a" />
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
      <g stroke="#e7c56a" strokeWidth="7" opacity="0.55">
        <line x1="600" y1="188" x2="600" y2="78" />
        <line x1="600" y1="188" x2="760" y2="96" />
        <line x1="600" y1="188" x2="440" y2="96" />
        <line x1="600" y1="188" x2="840" y2="150" />
        <line x1="600" y1="188" x2="360" y2="150" />
        <line x1="600" y1="188" x2="900" y2="210" />
        <line x1="600" y1="188" x2="300" y2="210" />
      </g>
      <circle cx="600" cy="188" r="46" fill="url(#sun-ab)" />
      <g>
        <SteppedTower x={90} y={470} width={250} levels={4} fill="#f4e7c4" />
        <SteppedTower x={470} y={470} width={280} levels={5} fill="#0e6a4c" />
        <SteppedTower x={820} y={470} width={270} levels={4} fill="#f7edd2" />
        <path d="M600 168 L612 148 L600 128 L588 148 Z" fill="#e7c56a" />
      </g>
      <g fill="#fff8e4" opacity="0.9">
        <rect x="150" y="300" width="14" height="22" />
        <rect x="190" y="250" width="14" height="22" />
        <rect x="560" y="230" width="16" height="26" />
        <rect x="600" y="210" width="16" height="26" />
        <rect x="900" y="280" width="14" height="22" />
        <rect x="980" y="250" width="14" height="22" />
      </g>
      <rect x="0" y="470" width="1200" height="170" fill="#1f7a4e" />
      <rect x="80" y="508" width="1040" height="36" fill="#e7c56a" />
      <g>
        <circle cx="220" cy="448" r="22" fill="#2f8f62" />
        <rect x="214" y="448" width="12" height="28" fill="#d8b56a" />
        <circle cx="980" cy="444" r="24" fill="#217a52" />
        <rect x="972" y="444" width="14" height="30" fill="#d8b56a" />
      </g>
      <g>
        <Robot x={250} y={500} />
        <Robot x={560} y={492} />
        <Robot x={990} y={498} />
      </g>
    </g>
  );
}

function SteppedTower({
  x,
  y,
  width,
  levels,
  fill,
}: {
  x: number;
  y: number;
  width: number;
  levels: number;
  fill: string;
}) {
  const step = 46;
  const inset = width * 0.08;
  let path = "";
  for (let level = 0; level < levels; level += 1) {
    const left = x + inset * level;
    const right = x + width - inset * level;
    const bottom = y - step * level;
    const top = y - step * (level + 1);
    path += `M${left} ${bottom} L${left} ${top} L${right} ${top} L${right} ${bottom} `;
  }
  const crownLeft = x + inset * (levels - 1);
  const crownRight = x + width - inset * (levels - 1);
  const crownBase = y - step * levels;
  const crownMid = (crownLeft + crownRight) / 2;
  path += `M${crownLeft} ${crownBase} L${crownMid} ${crownBase - 42} L${crownRight} ${crownBase} `;
  const flutes = [];
  for (let i = 1; i <= 4; i += 1) {
    const fx = x + (width * i) / 5;
    flutes.push(<line key={fx} x1={fx} y1={y - 8} x2={fx} y2={crownBase + 8} stroke="#e7c56a" strokeWidth="3" />);
  }
  const chevronY = y - step - 8;
  let chevron = `M${x + 12} ${chevronY}`;
  for (let cx = x + 12; cx < x + width - 12; cx += 18) {
    chevron += ` L${cx + 9} ${chevronY - 10} L${cx + 18} ${chevronY}`;
  }
  return (
    <g>
      <path d={path} fill={fill} stroke="#146b4e" strokeWidth="3" />
      {flutes}
      <path d={chevron} fill="none" stroke="#e7c56a" strokeWidth="3" />
    </g>
  );
}

function Details() {
  return (
    <g>
      <g className="detail-traffic">
        <Car x={40} y={520} fill="#b23b3b" />
        <Car x={170} y={526} fill="#d9dde2" />
        <Car x={300} y={518} fill="#e1b23a" wide />
        <Car x={470} y={524} fill="#2f5f93" />
        <Car x={620} y={522} fill="#9a3d3d" />
        <Car x={780} y={526} fill="#d9dde2" />
        <Car x={930} y={520} fill="#2c6b4f" wide />
        <Car x={1080} y={524} fill="#35527a" />
      </g>
      <g className="detail-av">
        <rect x="120" y="514" width="160" height="22" rx="11" fill="#f7f1de" stroke="#0e3b32" strokeWidth="2" />
        <rect x="360" y="510" width="220" height="26" rx="8" fill="#12362e" stroke="#e7c56a" strokeWidth="3" />
        <rect x="390" y="516" width="40" height="10" fill="#e7c56a" />
        <rect x="470" y="516" width="40" height="10" fill="#e7c56a" />
        <rect x="700" y="514" width="150" height="22" rx="11" fill="#f7f1de" stroke="#0e3b32" strokeWidth="2" />
        <rect x="940" y="512" width="170" height="24" rx="12" fill="#f7f1de" stroke="#0e3b32" strokeWidth="2" />
      </g>
      <g className="detail-solar" fill="#16302a" stroke="#e7c56a" strokeWidth="2">
        <path d="M140 500 L1060 500 L1040 470 L160 470 Z" fill="#1f7a4e" />
        <path d="M180 488 H1020" stroke="#e7c56a" />
        <rect x="100" y="248" width="46" height="16" />
        <rect x="340" y="220" width="40" height="14" />
        <rect x="600" y="188" width="52" height="16" />
        <rect x="900" y="230" width="48" height="16" />
        <rect x="990" y="200" width="44" height="14" />
      </g>
      <g className="detail-build" stroke="#e7c56a" fill="#d8b56a" strokeWidth="3">
        <rect x="250" y="210" width="36" height="260" fill="#f4e7c4" />
        <rect x="300" y="180" width="28" height="290" fill="#efe0b4" />
        <line x1="180" y1="470" x2="210" y2="160" />
        <line x1="210" y1="160" x2="280" y2="160" />
        <line x1="250" y1="160" x2="250" y2="210" />
        <line x1="820" y1="470" x2="860" y2="140" />
        <line x1="860" y1="140" x2="940" y2="140" />
        <line x1="900" y1="140" x2="900" y2="200" />
      </g>
      <g className="detail-invest" fill="#f7f1de" stroke="#0e3b32" strokeWidth="2">
        <rect x="150" y="78" width="36" height="14" />
        <rect x="186" y="82" width="22" height="6" fill="#e7c56a" />
        <rect x="128" y="82" width="22" height="6" fill="#e7c56a" />
        <circle cx="168" cy="85" r="3" fill="#0e6b4c" />
      </g>
      <g className="detail-park">
        <ellipse cx="430" cy="458" rx="70" ry="16" fill="#2f8f62" />
        <Person x={400} y={430} />
        <Person x={440} y={426} />
        <ellipse cx="760" cy="456" rx="64" ry="14" fill="#217a52" />
        <Person x={740} y={428} />
      </g>
    </g>
  );
}

function Car({ x, y, fill, wide = false }: { x: number; y: number; fill: string; wide?: boolean }) {
  const width = wide ? 110 : 78;
  return (
    <g>
      <rect x={x} y={y} width={width} height="28" rx="4" fill={fill} />
      <circle cx={x + 16} cy={y + 28} r="7" fill="#1d232a" />
      <circle cx={x + width - 18} cy={y + 28} r="7" fill="#1d232a" />
    </g>
  );
}

function Person({ x, y }: { x: number; y: number }) {
  return (
    <g fill="#f7f1de" stroke="#0e3b32" strokeWidth="2">
      <circle cx={x} cy={y} r="7" />
      <path d={`M${x} ${y + 8} L${x} ${y + 26}`} />
      <path d={`M${x - 10} ${y + 16} L${x + 10} ${y + 16}`} />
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
