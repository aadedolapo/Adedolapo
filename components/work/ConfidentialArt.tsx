import { Cells } from "@/components/sections/ProjectArt";

/**
 * Visual for confidential (patent-pending) work: the generic cell drawing, blurred behind frosted
 * glass, with a lock pill. Reveals nothing about the method. The blur "breathes" on card hover
 * (CSS only, off with reduced motion).
 */
export function ConfidentialArt() {
  return (
    <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-dark text-leaf">
      <svg
        viewBox="0 0 320 180"
        className="frost-art absolute inset-0 h-full w-full scale-110 [filter:blur(7px)]"
        aria-hidden="true"
        focusable="false"
      >
        <Cells />
      </svg>
      <div className="absolute inset-0 bg-white/5 backdrop-blur-[2px]" aria-hidden="true" />
      <div className="absolute inset-0 grid place-items-center p-4">
        <p className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-ink bg-card px-4 py-2 text-sm font-semibold text-ink shadow-[3px_3px_0_var(--color-ink)]">
          <svg viewBox="0 0 16 16" className="size-4" fill="currentColor" aria-hidden="true" focusable="false">
            <path d="M8 1a3.5 3.5 0 0 0-3.5 3.5V6H4a1.5 1.5 0 0 0-1.5 1.5v6A1.5 1.5 0 0 0 4 15h8a1.5 1.5 0 0 0 1.5-1.5v-6A1.5 1.5 0 0 0 12 6h-.5V4.5A3.5 3.5 0 0 0 8 1Zm2 5H6V4.5a2 2 0 1 1 4 0V6Z" />
          </svg>
          Confidential · patent pending
        </p>
      </div>
    </div>
  );
}
