/** Round play/pause button in the top-right corner of work-card media (WCAG 2.2.2). */
export function PlayToggle({ playing, onToggle, what }: { playing: boolean; onToggle: () => void; what: string }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={playing ? `Pause ${what}` : `Play ${what}`}
      className="absolute top-2.5 right-2.5 grid size-9 place-items-center rounded-full border-[1.5px] border-ink bg-card text-ink shadow-[2px_2px_0_var(--color-ink)]"
    >
      <svg viewBox="0 0 16 16" className="size-3.5" fill="currentColor" aria-hidden="true" focusable="false">
        {playing ? <path d="M4 3h3v10H4zM9 3h3v10H9z" /> : <path d="M5 3l8 5-8 5z" />}
      </svg>
    </button>
  );
}
