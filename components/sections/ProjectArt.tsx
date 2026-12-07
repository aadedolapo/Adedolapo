/**
 * Simple drawings of each project's idea for the work cards. They are illustrations,
 * not results or research data, and every card labels them as such.
 */

const W = 320;
const H = 180;

export function Cells() {
  const cells: [number, number, number][] = [
    [60, 60, 26], [120, 95, 30], [190, 55, 24], [250, 110, 32], [95, 145, 22], [175, 140, 26], [275, 45, 20],
  ];
  return (
    <>
      {cells.map(([x, y, r]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r={r} fill="currentColor" fillOpacity={0.12} stroke="currentColor" strokeWidth={2} />
          <circle cx={x} cy={y} r={3.5} fill="currentColor" />
        </g>
      ))}
    </>
  );
}

function Slices() {
  return (
    <>
      {Array.from({ length: 6 }, (_, i) => {
        const y = 48 + i * 18;
        const x = 60 + i * 14;
        return (
          <path
            key={i}
            d={`M${x} ${y}l120 0l40 -26l-120 0z`}
            fill="currentColor"
            fillOpacity={0.06 + i * 0.05}
            stroke="currentColor"
            strokeOpacity={0.75}
          />
        );
      })}
      <path d="M150 78c20 10 30 40 60 50" stroke="currentColor" strokeWidth={3} fill="none" />
    </>
  );
}

function Gpus() {
  return (
    <>
      {Array.from({ length: 4 }, (_, i) => {
        const x = 30 + i * 70;
        return (
          <g key={i}>
            <rect x={x} y={40} width={56} height={90} rx={8} fill="currentColor" fillOpacity={0.1} stroke="currentColor" />
            {Array.from({ length: 5 }, (_, j) => (
              <rect key={j} x={x + 8} y={52 + j * 15} width={40 - ((i + j) % 3) * 10} height={7} rx={3} fill="currentColor" fillOpacity={0.85} />
            ))}
          </g>
        );
      })}
      <path d="M58 145h210" stroke="currentColor" strokeDasharray="4 5" />
    </>
  );
}

function Skeleton() {
  const n: [number, number][] = [[50, 130], [100, 95], [150, 110], [140, 50], [200, 80], [250, 40], [260, 125], [90, 40]];
  const e: [number, number][] = [[0, 1], [1, 2], [1, 7], [2, 3], [2, 4], [4, 5], [4, 6]];
  return (
    <>
      {e.map(([a, b]) => (
        <line key={`${a}-${b}`} x1={n[a][0]} y1={n[a][1]} x2={n[b][0]} y2={n[b][1]} stroke="currentColor" strokeWidth={3} />
      ))}
      {n.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={7} fill="currentColor" />
      ))}
    </>
  );
}

// Fixed pseudo-random layout, computed once, so the drawing is identical on server and client.
const SCATTER = (() => {
  let seed = 7;
  const rand = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  return Array.from({ length: 70 }, () => [40 + rand() * 170, 40 + rand() * 100] as const);
})();

function Scatter() {
  const pts = SCATTER;
  return (
    <>
      {pts.map(([x, y], i) => (
        <circle key={i} cx={x.toFixed(1)} cy={y.toFixed(1)} r={3} fill="currentColor" fillOpacity={0.55} />
      ))}
      {[[262, 52], [240, 140]].map(([x, y]) => (
        <g key={x}>
          <circle cx={x} cy={y} r={5} fill="currentColor" />
          <circle cx={x} cy={y} r={16} fill="none" stroke="currentColor" strokeWidth={2} />
        </g>
      ))}
    </>
  );
}

function Rag() {
  return (
    <>
      {Array.from({ length: 4 }, (_, i) => (
        <rect key={i} x={36} y={32 + i * 30} width={90} height={20} rx={5} fill="currentColor" fillOpacity={i === 1 ? 0.9 : 0.2} />
      ))}
      <path d="M136 72h34" stroke="currentColor" strokeWidth={2} />
      <path d="M170 66l10 6l-10 6z" fill="currentColor" />
      <rect x={188} y={40} width={104} height={60} rx={14} fill="currentColor" fillOpacity={0.15} stroke="currentColor" />
      <rect x={200} y={56} width={70} height={6} rx={3} fill="currentColor" />
      <rect x={200} y={70} width={50} height={6} rx={3} fill="currentColor" fillOpacity={0.6} />
      <path d="M210 100l-8 14l22-14" fill="currentColor" fillOpacity={0.15} stroke="currentColor" />
    </>
  );
}

const ART: Record<string, () => React.ReactElement> = {
  "cell-detection": Cells,
  "volume-segmantics": Slices,
  "distributed-training": Gpus,
  "volume-em-analysis": Skeleton,
  "fraud-detection": Scatter,
  "bible-study-rag": Rag,
};

// Three surface/ink pairs, cycled across the cards.
const PALETTES = [
  "bg-dark text-leaf",
  "bg-[#13245e] text-[#9db4ff]",
  "bg-[#3b2a06] text-amber",
];

export function ProjectArt({ slug, index }: { slug: string; index: number }) {
  const Art = ART[slug];
  return (
    <div className={`relative aspect-[16/10] overflow-hidden rounded-2xl ${PALETTES[index % PALETTES.length]}`}>
      {Art && (
        <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" aria-hidden="true" focusable="false">
          <Art />
        </svg>
      )}
      <span className="absolute bottom-2.5 left-2.5 rounded-full border-[1.5px] border-ink bg-card px-2.5 py-1 font-mono text-[0.6875rem] leading-none text-ink">
        illustration
      </span>
    </div>
  );
}
