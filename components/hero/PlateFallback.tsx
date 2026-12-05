import { ANCHORS, ANNOTATIONS, type Vec3 } from "@/experiences/hero-universe/neuron";
import { CAMERA_Z, FRAME_H, FRAME_W } from "@/experiences/hero-universe/frame";
import { asset } from "@/lib/site";

/**
 * Static versions of the three plate states: stills captured from the live render
 * (tools/neuron/capture_stills.py) at the frame's exact aspect, so the canvas fades
 * in over them without a jump. Shown without JS, with reduced motion, on devices that
 * can't run the scene, while it loads, and if it fails. Annotations are drawn here in
 * SVG from the same anchors the live scene uses.
 */

const STATES = ["a", "b", "c"] as const;
const r = (n: number) => Math.round(n * 1000) / 1000;

// Perspective projection matching the WebGL camera when the canvas has the frame's aspect.
function project([x, y, z]: Vec3): [number, number] {
  const f = CAMERA_Z / (CAMERA_Z - z);
  return [r(x * f), r(-y * f)];
}

function Annotations({ state }: { state: (typeof STATES)[number] }) {
  return (
    <g className="plate-svg-anno font-mono" fontSize="0.052" letterSpacing="0.06em">
      {ANCHORS.map((a, k) => {
        const [x, y] = project(state === "c" ? a.engineered : a.organic);
        // Labels point outwards, except near the frame edge where they would clip.
        const edge = FRAME_W * 0.3;
        const dir = x > edge ? -1 : x < -edge ? 1 : x > 0 ? 1 : -1;
        const lx = r(x + dir * 0.36), ly = r(y - 0.22);
        return (
          <g key={k}>
            <circle cx={x} cy={y} r="0.018" fill="none" stroke="var(--color-mint)" strokeWidth="0.005" />
            <path d={`M${x} ${y}L${lx} ${ly}`} stroke="var(--color-silver)" strokeWidth="0.004" />
            <text
              x={r(lx + dir * 0.02)}
              y={ly}
              dominantBaseline="middle"
              textAnchor={dir < 0 ? "end" : "start"}
              fill="var(--color-ice)"
              stroke="var(--color-obsidian)"
              strokeWidth="0.022"
              paintOrder="stroke"
              style={{ textTransform: "uppercase" }}
            >
              {ANNOTATIONS[state][k]}
            </text>
          </g>
        );
      })}
    </g>
  );
}

export function PlateFallback() {
  return (
    <>
      {STATES.map((s) => (
        <svg
          key={s}
          viewBox={`${-FRAME_W / 2} ${-FRAME_H / 2} ${FRAME_W} ${FRAME_H}`}
          preserveAspectRatio="xMidYMid meet"
          className="plate-layer"
          data-for={s}
          aria-hidden
          focusable={false}
        >
          <image
            href={asset(`plate/neuron-${s}.webp`)}
            x={-FRAME_W / 2}
            y={-FRAME_H / 2}
            width={FRAME_W}
            height={FRAME_H}
            preserveAspectRatio="xMidYMid slice"
          />
          <Annotations state={s} />
        </svg>
      ))}
    </>
  );
}
