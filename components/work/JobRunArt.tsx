"use client";

import { useEffect, useRef, useState } from "react";
import { usePlayback } from "./usePlayback";
import { PlayToggle } from "./PlayToggle";

/**
 * Animated ILLUSTRATION of one Slurm job's life: submit → queued → running on four GPUs with mixed
 * precision → completed. Written from scratch: no output, names or numbers from real work.
 * Drawn in SVG so it stays sharp at any size; driven by a tick counter, so every frame is a pure
 * function of time and the paused/reduced-motion state is just one frame.
 */

const TICK_MS = 100;
const TOTAL = 118; // ~12 s loop
const STILL = 74; // frame shown when not playing: mid-run

const SUBMIT = "sbatch train.slurm";
const COLS = [
  [16, "JOBID"],
  [58, "PARTITION"],
  [120, "STATE"],
  [182, "TIME"],
] as const;
const QUEUE = "squeue --me";

const C = {
  prompt: "var(--color-amber)",
  text: "var(--color-ice)",
  muted: "var(--color-silver)",
  ok: "var(--color-leaf)",
  wait: "var(--color-amber)",
  track: "rgb(232 238 242 / 0.12)",
};

function clock(seconds: number) {
  const s = Math.floor(seconds);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  return `${h}:${String(m).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}

function frame(t: number) {
  const typed1 = SUBMIT.slice(0, Math.min(SUBMIT.length, Math.floor(t * 1.6)));
  const submitted = t >= 14;
  const typed2 = t >= 18 ? QUEUE.slice(0, Math.min(QUEUE.length, Math.floor((t - 18) * 1.6))) : "";
  const showTable = t >= 26;
  const running = t >= 40;
  const done = t >= 100;
  const p = done ? 1 : running ? (t - 40) / 60 : 0; // training progress 0..1
  const state = done ? "COMPLETED" : running ? "RUNNING" : "PENDING";
  const time = clock(p * 5 * 3600 + (running && !done ? (t % 10) * 7 : 0));
  const epoch = Math.max(1, Math.ceil(p * 50));
  const util = (i: number) => (running && !done ? 88 + ((t * 7 + i * 13) % 11) : 0);
  return { typed1, submitted, typed2, showTable, running, done, state, time, epoch, util, p };
}

export function JobRunArt({ mode }: { mode: "hover" | "auto" }) {
  const wrap = useRef<HTMLDivElement>(null);
  const { playing, toggle, resetKey } = usePlayback(wrap, mode);
  // Ticks belong to one "run", identified by resetKey. A new run (first play, or after hover
  // ends) starts from the top; until it ticks, and whenever no run is under way, show the still.
  const [run, setRun] = useState({ key: -1, tick: 0 });

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(
      () => setRun((r) => (r.key === resetKey ? { key: r.key, tick: (r.tick + 1) % TOTAL } : { key: resetKey, tick: 0 })),
      TICK_MS,
    );
    return () => window.clearInterval(id);
  }, [playing, resetKey]);

  const t = run.key === resetKey ? run.tick : STILL;
  const f = frame(t);
  const mono = { fontFamily: "var(--font-mono)", fontSize: 9 } as const;

  return (
    <div ref={wrap} className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-dark">
      <svg
        viewBox="0 0 320 200"
        className="absolute inset-0 h-full w-full"
        role="img"
        aria-label="Illustration of a training job on a GPU supercomputer: the job is submitted with Slurm, waits in the queue, runs on four GPUs with mixed precision, and completes with a checkpoint saved."
      >
        <g style={mono}>
          <text x="16" y="20" fill={C.prompt}>
            $ <tspan fill={C.text}>{f.typed1}</tspan>
          </text>
          {f.submitted && (
            <text x="16" y="32" fill={C.muted}>
              Submitted batch job 1042
            </text>
          )}
          {t >= 18 && (
            <text x="16" y="48" fill={C.prompt}>
              $ <tspan fill={C.text}>{f.typed2}</tspan>
            </text>
          )}
          {f.showTable && (
            <>
              <text y="61" fill={C.muted}>
                {COLS.map(([x, label]) => (
                  <tspan key={label} x={x}>
                    {label}
                  </tspan>
                ))}
              </text>
              <text y="73" fill={C.text}>
                <tspan x={COLS[0][0]}>1042</tspan>
                <tspan x={COLS[1][0]}>gpu</tspan>
                <tspan x={COLS[2][0]} fill={f.running ? C.ok : C.wait}>
                  {f.state}
                </tspan>
                <tspan x={COLS[3][0]}>{f.running ? f.time : "0:00:00"}</tspan>
              </text>
            </>
          )}
          {f.showTable &&
            [0, 1, 2, 3].map((i) => {
              const y = 88 + i * 14;
              const fill = f.done ? 1 : f.util(i) / 100;
              return (
                <g key={i}>
                  <text x="16" y={y + 6.5} fill={C.muted}>
                    GPU{i}
                  </text>
                  <rect x="48" y={y} width="180" height="8" rx="2" fill={C.track} />
                  <rect x="48" y={y} width={180 * fill} height="8" rx="2" fill={f.done ? C.muted : C.ok} />
                  <text x="236" y={y + 6.5} fill={C.muted}>
                    {f.done ? "idle" : f.running ? `${f.util(i)}%` : "--"}
                  </text>
                </g>
              );
            })}
          {f.running && (
            <text x="16" y="150" fill={f.done ? C.ok : C.text}>
              {f.done
                ? "✓ 50/50 epochs · checkpoint saved"
                : `epoch ${f.epoch}/50 · mixed precision`}
            </text>
          )}
        </g>
      </svg>
      <span className="absolute bottom-2.5 left-2.5 rounded-full border-[1.5px] border-ink bg-card px-2.5 py-1 font-mono text-[0.6875rem] leading-none text-ink">
        {mode === "hover" && !playing ? (
          <>
            <span className="hidden [@media(hover:hover)]:inline">▶ Hover to play</span>
            <span className="[@media(hover:hover)]:hidden">illustration</span>
          </>
        ) : (
          "illustration"
        )}
      </span>
      <PlayToggle playing={playing} onToggle={toggle} what="animation" />
    </div>
  );
}
