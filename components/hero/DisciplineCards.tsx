"use client";

import { useEffect, useState } from "react";
import type { disciplines as Disciplines } from "@/content/home";
import { onStep, selectStep } from "./plateEvents";

type Props = { items: typeof Disciplines };

/**
 * The three disciplines as a compact row. Hovering, focusing or tapping a card morphs the
 * neuron to that stage; leaving resumes the gentle auto-cycle. The card matching the stage
 * on screen is highlighted. Text is complete without the figure.
 */
export function DisciplineCards({ items }: Props) {
  const [current, setCurrent] = useState(0);
  useEffect(() => onStep(setCurrent), []);

  return (
    <ol className="grid gap-6 md:grid-cols-3">
      {items.map((d, i) => {
        const on = current === i;
        return (
          <li
            key={d.state}
            onPointerEnter={(e) => e.pointerType === "mouse" && selectStep(i)}
            onPointerLeave={(e) => e.pointerType === "mouse" && selectStep(null)}
            className={`ink-card relative flex flex-col p-7 transition-[transform,box-shadow,background-color] duration-200 ease-calm lg:p-8 ${
              on ? "-translate-x-[3px] -translate-y-[3px] bg-[#f6f8ff] shadow-[8px_8px_0_var(--color-cobalt)]" : ""
            }`}
          >
            <p className="t-label flex items-center gap-2">
              {d.figure}
              <span
                aria-hidden="true"
                className={`ml-auto size-2 rounded-full transition-colors ${on ? "bg-cobalt" : "bg-rule"}`}
              />
            </p>
            <h3 className="t-h3 mt-3 text-[clamp(1.4rem,1.2rem+0.6vw,1.75rem)]">
              {/* The button covers the whole card (after: inset-0), so a tap anywhere selects it. */}
              <button
                type="button"
                aria-pressed={on}
                onClick={() => selectStep(i)}
                onFocus={() => selectStep(i)}
                onBlur={() => selectStep(null)}
                className="text-left after:absolute after:inset-0 after:rounded-[1.5rem] after:content-[''] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-cobalt"
              >
                {d.title}
                <span className="sr-only">: show this stage in the 3D figure</span>
              </button>
            </h3>
            <p className="mt-3 text-muted">{d.body}</p>
          </li>
        );
      })}
    </ol>
  );
}
