"use client";

import dynamic from "next/dynamic";
import { Component, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { NEURON_MODEL } from "@/experiences/hero-universe/neuron";
import { plateStore } from "@/experiences/hero-universe/transitions/progress";
import { asset } from "@/lib/site";
import { announceStep, onSelectStep } from "./plateEvents";

// three.js and R3F live only in this chunk, fetched after first paint.
const HeroCanvas = dynamic(() => import("@/experiences/hero-universe/HeroCanvas"), { ssr: false });

type Tier = "high" | "low" | "static";
type CanvasState = "static" | "loading" | "ready";

function webglAvailable() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/** Decided once on mount — ARCHITECTURE §5 "Quality tiers". */
function detectTier(): Tier {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return "static";
  if (!webglAvailable()) return "static";
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  if (nav.connection?.saveData) return "static";
  const coarse = matchMedia("(pointer: coarse)").matches;
  const narrow = innerWidth < 1024;
  const cores = nav.hardwareConcurrency ?? 4;
  const memory = nav.deviceMemory ?? 8;
  if (coarse || narrow || cores <= 4 || memory <= 4) return "low";
  return "high";
}

class CanvasBoundary extends Component<{ onError: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

/** Seconds each stage stays on screen while nobody is interacting. */
const CYCLE_MS = 5500;

export function PlateFigure({ children, className = "" }: { children: ReactNode; className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  const annotations = useRef<(HTMLDivElement | null)[]>([]);
  const [tier, setTier] = useState<Tier>("static");
  const [canvas, setCanvas] = useState<CanvasState>("static");
  const [mount, setMount] = useState(false);
  const [active, setActive] = useState(true);

  // Tier + deferred load of the WebGL chunk.
  useEffect(() => {
    const t = detectTier();
    if (t === "static") return;
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 250));
    const cancel = window.cancelIdleCallback ?? window.clearTimeout;
    // Fetch the model in parallel with the WebGL chunk rather than after it; GLTFLoader then
    // reads it from the HTTP cache. Never runs on the static tier (reduced motion, data saver).
    const preload = document.createElement("link");
    preload.rel = "preload";
    preload.as = "fetch";
    preload.crossOrigin = "anonymous";
    preload.href = asset(NEURON_MODEL);
    document.head.append(preload);
    const id = idle(() => {
      setTier(t);
      setCanvas("loading");
      setMount(true);
    });
    const rm = matchMedia("(prefers-reduced-motion: reduce)");
    const onMotion = () => {
      if (rm.matches) {
        setMount(false);
        setCanvas("static");
        setTier("static");
      }
    };
    rm.addEventListener("change", onMotion);
    return () => {
      cancel(id);
      rm.removeEventListener("change", onMotion);
    };
  }, []);

  // Stage controller: cycles A → B → C on its own while the figure is visible, and holds a
  // stage while a discipline card is hovered, focused or tapped (plateEvents). Also drives
  // the static crossfade, so it runs on every tier. Reduced motion: no auto-cycle.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let step = 0;
    let held: number | null = null;
    let visible = true;

    const apply = (s: number) => {
      step = s;
      plateStore.target = s;
      el.style.setProperty("--plate-progress", String(s));
      el.dataset.state = "abc"[s];
      announceStep(s);
    };
    apply(0);
    plateStore.current = 0;

    const timer = window.setInterval(() => {
      if (held === null && visible && !document.hidden && !reduce.matches) apply((step + 1) % 3);
    }, CYCLE_MS);
    const stop = onSelectStep((s) => {
      held = s;
      if (s !== null) apply(s);
    });
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
    });
    io.observe(el);
    return () => {
      window.clearInterval(timer);
      stop();
      io.disconnect();
    };
  }, []);

  // Pause the render loop when the figure is off-screen or the tab is hidden.
  useEffect(() => {
    const el = root.current;
    if (!el || !mount) return;
    let visible = true;
    const sync = () => setActive(visible && !document.hidden);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      sync();
    });
    io.observe(el);
    document.addEventListener("visibilitychange", sync);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [mount]);

  // Subtle pointer parallax, capable devices only.
  useEffect(() => {
    if (tier !== "high") return;
    const onMove = (e: PointerEvent) => {
      plateStore.pointerX = (e.clientX / innerWidth) * 2 - 1;
      plateStore.pointerY = (e.clientY / innerHeight) * 2 - 1;
    };
    addEventListener("pointermove", onMove, { passive: true });
    return () => removeEventListener("pointermove", onMove);
  }, [tier]);

  const fail = useCallback((reason: string) => {
    console.warn(`[hero] live render unavailable (${reason}); showing static plate.`);
    setMount(false);
    setCanvas("static");
    setTier("static");
  }, []);
  const ready = useCallback(() => setCanvas("ready"), []);
  const slow = useCallback(
    (next: "high" | "low" | "static") => (next === "static" ? fail("slow device") : setTier(next)),
    [fail],
  );

  return (
    <div ref={root} className={`plate ${className}`} data-state="a" data-canvas={canvas} aria-hidden="true">
      <div className="absolute inset-x-0 top-0 bottom-12 lg:bottom-14">
        {children}
        {mount && tier !== "static" && (
          <div className="plate-canvas">
            <CanvasBoundary onError={() => fail("render error")}>
              <HeroCanvas
                tier={tier}
                active={active}
                parallax={tier === "high"}
                annotations={annotations}
                onReady={ready}
                onFail={fail}
                onSlow={slow}
              />
            </CanvasBoundary>
          </div>
        )}
      </div>

      {/* Caption bar */}
      <div className="t-label absolute inset-x-0 bottom-0 flex h-12 items-center gap-4 border-t border-line px-5 text-silver lg:h-14 lg:gap-5 lg:px-6">
        <span className="whitespace-nowrap text-ice">
          Fig. 01 —{" "}
          <span data-when="a">A · Biological</span>
          <span data-when="b">B · Computational</span>
          <span data-when="c">C · Engineering</span>
        </span>
        <span className="plate-meter relative h-px w-16 shrink-0 bg-line-strong sm:w-32 xl:w-44">
          <span className="plate-meter-fill absolute inset-0 bg-mint" />
          {(["a", "b", "c"] as const).map((s, i) => (
            <span
              key={s}
              data-stop={s}
              className="plate-stop absolute top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full border"
              style={{ left: `${i * 50}%` }}
            />
          ))}
        </span>
        <span className="ml-auto hidden truncate text-right normal-case tracking-normal sm:inline">
          <span data-canvas-when="ready">Real-time render</span>
          <span data-canvas-when="loading">Loading render…</span>
          <span data-canvas-when="static">Static plate</span>
          {" · "}procedural illustration, not research data
        </span>
      </div>
    </div>
  );
}
