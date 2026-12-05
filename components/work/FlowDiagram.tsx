import type { Step } from "@/content/caseStudies";

/**
 * Architecture as a flow of outlined steps. Horizontal with arrows on wide screens, vertical on
 * small ones. Real HTML (an ordered list), so it reads correctly without the visuals.
 */
export function FlowDiagram({ caption, steps }: { caption: string; steps: Step[] }) {
  return (
    <figure className="ink-card overflow-hidden p-6 lg:p-8">
      <ol className="flex flex-col items-stretch gap-3 lg:flex-row lg:flex-wrap lg:items-center">
        {steps.map((s, i) => (
          <li key={s.label} className="flex flex-col items-stretch gap-3 lg:flex-row lg:items-center">
            <div
              className={`rounded-2xl border-[1.5px] border-ink px-4 py-3 ${
                i === steps.length - 1 ? "bg-amber" : i === 0 ? "bg-[#e6ecff]" : "bg-paper"
              }`}
            >
              <p className="font-semibold leading-tight">{s.label}</p>
              {s.detail && <p className="mt-0.5 font-mono text-[0.6875rem] leading-snug text-muted">{s.detail}</p>}
            </div>
            {i < steps.length - 1 && (
              <span aria-hidden="true" className="self-center font-mono text-cobalt">
                <span className="lg:hidden">↓</span>
                <span className="hidden lg:inline">→</span>
              </span>
            )}
          </li>
        ))}
      </ol>
      <figcaption className="t-label mt-6 normal-case tracking-normal">{caption}</figcaption>
    </figure>
  );
}
