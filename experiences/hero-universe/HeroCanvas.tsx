"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { NoToneMapping } from "three";
import { Suspense, useRef, type RefObject } from "react";
import { CAMERA_FOV, CAMERA_Z } from "./frame";
import { Neuron, type Tier } from "./scenes/Neuron";

export type HeroCanvasProps = {
  tier: Tier;
  active: boolean;
  parallax: boolean;
  annotations: RefObject<(HTMLDivElement | null)[]>;
  onReady: () => void;
  onFail: (reason: string) => void;
  /** Called once if measured frame times say the device can't keep up. */
  onSlow: (next: Tier | "static") => void;
};

/** Signals the first rendered frame, then measures frame time for ~2 s. */
function Probe({ tier, onReady, onSlow }: Pick<HeroCanvasProps, "tier" | "onReady" | "onSlow">) {
  const s = useRef({ frames: 0, total: 0, done: false, ready: false });
  useFrame((_, dt) => {
    const st = s.current;
    if (!st.ready) {
      st.ready = true;
      requestAnimationFrame(onReady);
      return;
    }
    // Still capture (tools/neuron/capture_stills.py) runs on software GL: never downgrade.
    if (st.done || (globalThis as { __PLATE_STILL__?: number }).__PLATE_STILL__ !== undefined) return;
    st.frames++;
    if (st.frames < 20) return; // skip warm-up (shader compile, first uploads)
    st.total += dt;
    if (st.frames === 140) {
      st.done = true;
      const avg = st.total / 120;
      if (tier === "high" && avg > 1 / 40) onSlow("low");
      else if (tier === "low" && avg > 1 / 24) onSlow("static");
    }
  });
  return null;
}

export default function HeroCanvas({ tier, active, parallax, annotations, onReady, onFail, onSlow }: HeroCanvasProps) {
  return (
    <Canvas
      className="!absolute inset-0"
      aria-hidden
      frameloop={active ? "always" : "never"}
      dpr={tier === "high" ? [1, 2] : [1, 1.5]}
      camera={{ fov: CAMERA_FOV, position: [0, 0, CAMERA_Z], near: 0.1, far: 50 }}
      gl={{ antialias: false, alpha: false, powerPreference: tier === "high" ? "high-performance" : "low-power" }}
      onCreated={({ gl }) => {
        gl.toneMapping = NoToneMapping; // keep the palette's mint exact
        gl.domElement.addEventListener(
          "webglcontextlost",
          (e) => {
            e.preventDefault();
            onFail("context lost");
          },
          { once: true },
        );
      }}
    >
      {/* The model streams in after first paint; the static plate stays up until the first real frame. */}
      <Suspense fallback={null}>
        <Neuron tier={tier} parallax={parallax} annotations={annotations} />
        <Probe tier={tier} onReady={onReady} onSlow={onSlow} />
      </Suspense>
    </Canvas>
  );
}
