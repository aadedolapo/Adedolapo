"use client";

import { useCallback, useEffect, useState, type RefObject } from "react";

/**
 * Shared play/pause logic for work-card media (screen recordings and animated illustrations).
 *
 * - mode "hover": plays while the pointer is over, or focus is inside, the nearest
 *   `[data-demo-card]` ancestor; on touch screens, while it is on screen.
 * - mode "auto": plays while on screen.
 *
 * Never starts by itself with reduced motion, but the viewer can always press play.
 * `resetKey` increments when hover playback ends, so the media can rewind.
 */
export function usePlayback(ref: RefObject<HTMLElement | null>, mode: "hover" | "auto") {
  const [wanted, setWanted] = useState(false);
  // null = follow hover/visibility; true/false = the viewer pressed play/pause.
  const [manual, setManual] = useState<boolean | null>(null);
  const [reduced, setReduced] = useState(false);
  const [resetKey, setResetKey] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncReduced = () => setReduced(mq.matches);
    syncReduced();
    mq.addEventListener("change", syncReduced);

    let cleanup = () => {};
    if (mode === "hover" && window.matchMedia("(hover: hover)").matches) {
      const card = el.closest<HTMLElement>("[data-demo-card]") ?? el;
      const enter = () => setWanted(true);
      const leave = () => {
        setWanted(false);
        setManual(null);
        setResetKey((k) => k + 1);
      };
      const focusOut = (e: FocusEvent) => {
        if (!card.contains(e.relatedTarget as Node | null)) leave();
      };
      card.addEventListener("pointerenter", enter);
      card.addEventListener("pointerleave", leave);
      card.addEventListener("focusin", enter);
      card.addEventListener("focusout", focusOut);
      cleanup = () => {
        card.removeEventListener("pointerenter", enter);
        card.removeEventListener("pointerleave", leave);
        card.removeEventListener("focusin", enter);
        card.removeEventListener("focusout", focusOut);
      };
    } else {
      const io = new IntersectionObserver(([entry]) => setWanted(entry.isIntersecting), { threshold: 0.5 });
      io.observe(el);
      cleanup = () => io.disconnect();
    }
    return () => {
      mq.removeEventListener("change", syncReduced);
      cleanup();
    };
  }, [ref, mode]);

  const playing = manual ?? (wanted && !reduced);
  const toggle = useCallback(() => setManual(!playing), [playing]);

  return { playing, toggle, resetKey };
}
