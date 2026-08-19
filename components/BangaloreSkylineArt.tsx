/* Hand-built illustration standing in for a photo: golden-hour Outer Ring
   Road traffic, a Namma Metro viaduct (purple/green line colours) and a
   modern Bengaluru skyline. No photo asset exists for this yet — swap for
   a real photograph when one is available. */

const BUILDINGS = [
  { x: 8, w: 46, h: 150, tone: "#241a3d" },
  { x: 56, w: 34, h: 210, tone: "#2c2049" },
  { x: 92, w: 52, h: 120, tone: "#201735" },
  { x: 146, w: 30, h: 260, tone: "#332757" },
  { x: 180, w: 44, h: 170, tone: "#241a3d" },
  { x: 228, w: 26, h: 300, tone: "#3a2c63", spire: true },
  { x: 258, w: 40, h: 190, tone: "#2c2049" },
  { x: 302, w: 56, h: 140, tone: "#201735" },
  { x: 362, w: 32, h: 230, tone: "#332757" },
  { x: 398, w: 46, h: 165, tone: "#241a3d" },
  { x: 448, w: 28, h: 280, tone: "#3a2c63", spire: true },
  { x: 480, w: 38, h: 195, tone: "#2c2049" },
  { x: 522, w: 54, h: 130, tone: "#201735" },
  { x: 580, w: 34, h: 245, tone: "#332757" },
  { x: 618, w: 46, h: 175, tone: "#241a3d" },
  { x: 668, w: 30, h: 215, tone: "#2c2049" },
  { x: 702, w: 50, h: 145, tone: "#201735" },
  { x: 756, w: 40, h: 185, tone: "#241a3d" },
];

const HORIZON_Y = 392;

function buildingWindows(b: (typeof BUILDINGS)[number], key: number) {
  const cols = Math.max(2, Math.floor(b.w / 11));
  const rows = Math.max(3, Math.floor(b.h / 16));
  const rects = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const lit = (r * 7 + c * 3 + key) % 5 !== 0;
      if (!lit) continue;
      const wx = b.x + 4 + c * (b.w / cols);
      const wy = HORIZON_Y - b.h + 10 + r * 15;
      rects.push(
        <rect
          key={`${key}-${r}-${c}`}
          x={wx}
          y={wy}
          width={4.5}
          height={6}
          rx={0.6}
          fill={r < rows * 0.35 ? "#ffd9a0" : "#ffb877"}
          opacity={0.55 + ((r + c) % 3) * 0.12}
        />
      );
    }
  }
  return rects;
}

const TRAFFIC = [
  { x: 30, color: "#e8e8ec" },
  { x: 78, color: "#f4c542", auto: true },
  { x: 122, color: "#c7cad4" },
  { x: 168, color: "#8f96ab" },
  { x: 214, color: "#e8e8ec" },
  { x: 258, color: "#f4c542", auto: true },
  { x: 306, color: "#c7cad4" },
  { x: 352, color: "#e8e8ec" },
  { x: 398, color: "#8f96ab" },
  { x: 444, color: "#f4c542", auto: true },
  { x: 490, color: "#c7cad4" },
  { x: 536, color: "#e8e8ec" },
  { x: 582, color: "#8f96ab" },
  { x: 628, color: "#f4c542", auto: true },
  { x: 674, color: "#e8e8ec" },
  { x: 720, color: "#c7cad4" },
];

const METRO_PILLARS = [40, 140, 240, 340, 440, 540, 640, 740];

export default function BangaloreSkylineArt({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 800 600"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      role="img"
      aria-label="Illustration of golden-hour Outer Ring Road traffic, a Namma Metro viaduct and Bengaluru's modern skyline"
    >
      <defs>
        <linearGradient id="bg-sky" x1="0" y1="0" x2="0.35" y2="1">
          <stop offset="0%" stopColor="#201b3a" />
          <stop offset="38%" stopColor="#5a3866" />
          <stop offset="66%" stopColor="#c9633f" />
          <stop offset="100%" stopColor="#ffb35c" />
        </linearGradient>
        <radialGradient id="bg-sun" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff4d6" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#ffcf7a" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#ffcf7a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="bg-road" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3a3542" />
          <stop offset="100%" stopColor="#141218" />
        </linearGradient>
        <linearGradient id="bg-metro" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9b5fc0" />
          <stop offset="100%" stopColor="#5f3688" />
        </linearGradient>
        <linearGradient id="bg-haze" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffb35c" stopOpacity="0" />
          <stop offset="100%" stopColor="#ffb35c" stopOpacity="0.18" />
        </linearGradient>
      </defs>

      {/* sky */}
      <rect x="0" y="0" width="800" height="600" fill="url(#bg-sky)" />
      <circle cx="610" cy="150" r="220" fill="url(#bg-sun)" />
      <circle cx="610" cy="150" r="46" fill="#fff2d2" opacity="0.9" />

      {/* skyline */}
      <rect x="0" y={HORIZON_Y} width="800" height="30" fill="url(#bg-haze)" />
      {BUILDINGS.map((b, i) => (
        <g key={b.x}>
          <rect x={b.x} y={HORIZON_Y - b.h} width={b.w} height={b.h} fill={b.tone} rx={2} />
          {b.spire && (
            <rect x={b.x + b.w / 2 - 2} y={HORIZON_Y - b.h - 26} width={4} height={26} fill={b.tone} />
          )}
          {buildingWindows(b, i)}
        </g>
      ))}

      {/* Namma Metro viaduct, set back behind the road */}
      <rect x="0" y={HORIZON_Y - 4} width="800" height="10" fill="#2a2733" />
      {METRO_PILLARS.map((x) => (
        <rect key={x} x={x} y={HORIZON_Y + 6} width={10} height={54} fill="#4a4658" />
      ))}
      <g>
        <rect x="330" y={HORIZON_Y - 30} width="150" height="30" rx="8" fill="url(#bg-metro)" />
        <rect x="336" y={HORIZON_Y - 24} width="138" height="8" rx="3" fill="#6fd08c" opacity="0.85" />
        {[0, 1, 2, 3, 4].map((i) => (
          <rect
            key={i}
            x={344 + i * 27}
            y={HORIZON_Y - 16}
            width={16}
            height={9}
            rx={1.5}
            fill="#e8f4ff"
            opacity="0.85"
          />
        ))}
        <circle cx="336" cy={HORIZON_Y - 4} r="3.5" fill="#2a2733" />
        <circle cx="474" cy={HORIZON_Y - 4} r="3.5" fill="#2a2733" />
      </g>

      {/* elevated Outer Ring Road, foreground */}
      <path
        d={`M0 ${HORIZON_Y + 70} Q400 ${HORIZON_Y + 40} 800 ${HORIZON_Y + 66} L800 ${HORIZON_Y + 118} Q400 ${HORIZON_Y + 92} 0 ${HORIZON_Y + 122} Z`}
        fill="url(#bg-road)"
      />
      <path
        d={`M0 ${HORIZON_Y + 96} Q400 ${HORIZON_Y + 68} 800 ${HORIZON_Y + 92}`}
        stroke="#ffd27a"
        strokeWidth="2.5"
        strokeDasharray="14 12"
        opacity="0.55"
        fill="none"
      />
      {Array.from({ length: 9 }, (_, i) => 30 + i * 96).map((x) => (
        <rect key={x} x={x} y={HORIZON_Y + 120} width={14} height={70} fill="#100e14" />
      ))}

      {/* dense traffic queue on the ORR */}
      {TRAFFIC.map((car) => {
        const y = HORIZON_Y + 76 + Math.sin(car.x / 90) * 8;
        return (
          <g key={car.x} transform={`translate(${car.x} ${y})`}>
            <rect x="0" y="6" width="26" height="12" rx="4" fill={car.color} />
            <rect x="4" y="1" width="18" height="8" rx="3" fill={car.color} opacity="0.75" />
            <rect x="0" y="14" width="26" height="3" rx="1.5" fill="#ff5a3c" opacity="0.85" />
            {car.auto && <rect x="9" y="-3" width="8" height="6" rx="1" fill="#1a1a1a" opacity="0.6" />}
          </g>
        );
      })}

      {/* warm foreground vignette so it sits naturally on a dark section */}
      <rect x="0" y="0" width="800" height="600" fill="url(#bg-haze)" opacity="0.4" />
    </svg>
  );
}
