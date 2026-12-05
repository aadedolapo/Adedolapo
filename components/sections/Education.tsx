import { certifications, education } from "@/content/home";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TodoText } from "@/components/ui/Todo";

/** Degrees as outlined cards (newest first), then certifications. */
export function Education() {
  return (
    <section id="education" aria-labelledby="education-title" className="section-y border-t-[1.5px] border-ink">
      <div className="shell">
        <SectionLabel>Education</SectionLabel>
        <h2 id="education-title" className="t-h2 mt-6 max-w-[14ch]">
          Where the <span className="text-cobalt">foundations</span> came from.
        </h2>

        <div className="mt-12 grid gap-8 lg:grid-cols-2 xl:grid-cols-3">
          {education.map((d) => (
            <article key={d.degree} className="ink-card flex flex-col p-7 lg:p-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className="pill">{d.period}</span>
                {d.award && <span className="pill bg-amber">{d.award}</span>}
              </div>
              <h3 className="t-h3 mt-6 text-[clamp(1.6rem,1.2rem+1.2vw,2.25rem)] leading-[1.05]">{d.degree}</h3>
              <p className="mt-2 font-medium text-cobalt">{d.org}</p>
              <p className="text-[0.9375rem] text-muted">{d.place}</p>

              <p className="mt-5 leading-relaxed text-ink/85">{d.summary}</p>

              {d.dissertation && (
                <div className="mt-5 rounded-2xl border-[1.5px] border-ink bg-paper p-4">
                  <p className="t-label">Dissertation</p>
                  <p className="mt-1.5 font-semibold leading-snug">{d.dissertation}</p>
                </div>
              )}

              <div className="mt-auto pt-6">
                <p className="t-label">Covered</p>
                <ul aria-label={`${d.degree} topics`} className="mt-3 flex flex-wrap gap-1.5">
                  {d.topics.map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-rule bg-paper px-2.5 py-1 font-mono text-[0.6875rem] leading-none"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <div className="ink-card mt-8 p-7 lg:p-9">
          <h3 className="t-h3">Certifications</h3>
          <ul className="mt-4">
            {certifications.map((c) => (
              <li
                key={c.name}
                className="grid gap-x-6 gap-y-1 border-t border-rule py-4 sm:grid-cols-[1fr_auto] sm:items-baseline"
              >
                <div>
                  <p className="font-semibold">{c.name}</p>
                  <p className="text-[0.9375rem] text-muted">{c.issuer}</p>
                </div>
                <p className="t-label normal-case tracking-normal">
                  <TodoText value={c.year} />
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
