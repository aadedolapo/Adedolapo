import { certifications, education } from "@/content/home";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { isTodo } from "@/lib/todo";

/**
 * Education as a compact list (owner chose option A, 2026-12-07): one row per qualification,
 * modules behind a native <details> toggle, certifications as a single line of pills.
 * Deliberately flat (no offset shadows) so the hero and Work stay the loudest sections.
 */
export function Education() {
  // Only certifications with a confirmed year are shown (the AWS one is still unconfirmed).
  const certs = certifications.filter((c) => !isTodo(c.year));

  return (
    <section id="education" aria-labelledby="education-title" className="section-y border-t-[1.5px] border-ink">
      <div className="shell">
        <SectionLabel>Education</SectionLabel>
        <h2 id="education-title" className="t-h2 mt-6 max-w-[14ch]">
          Where the <span className="text-cobalt">foundations</span> came from.
        </h2>

        <ol className="mt-12 border-t-[1.5px] border-ink">
          {education.map((d) => {
            const full = Boolean(d.dissertation);
            return (
              <li
                key={d.degree}
                className="grid gap-x-10 gap-y-2 border-b border-rule py-7 md:grid-cols-[10rem_1fr] lg:py-8"
              >
                <p className="font-mono text-[0.8125rem] text-muted md:pt-1.5">{d.period}</p>
                <div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                    <h3
                      className={
                        full
                          ? "t-h3 text-[clamp(1.35rem,1.1rem+0.8vw,1.85rem)] leading-tight"
                          : "text-[1.0625rem] font-semibold leading-snug"
                      }
                    >
                      {d.degree}
                    </h3>
                    {d.award && <span className="pill bg-amber">{d.award}</span>}
                  </div>
                  <p className="mt-1 text-[0.9375rem] text-muted">
                    <span className="font-medium text-ink">{d.org}</span> · {d.place}
                  </p>

                  {d.dissertation && (
                    <p className="measure mt-4 leading-relaxed text-ink/85">
                      <span className="t-label mr-2 normal-case tracking-normal">Dissertation</span>
                      {d.dissertation}
                    </p>
                  )}

                  {full && d.topics.length > 0 && (
                    <details className="group mt-4">
                      <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 text-[0.9375rem] font-semibold text-cobalt [&::-webkit-details-marker]:hidden">
                        <span aria-hidden="true" className="transition-transform group-open:rotate-90">
                          ▸
                        </span>
                        <span className="group-open:hidden">Show modules</span>
                        <span className="hidden group-open:inline">Hide modules</span>
                      </summary>
                      <ul aria-label={`${d.degree} modules`} className="mt-3 flex flex-wrap gap-1.5">
                        {d.topics.map((t) => (
                          <li
                            key={t}
                            className="rounded-full border border-rule bg-card px-2.5 py-1 font-mono text-[0.6875rem] leading-none"
                          >
                            {t}
                          </li>
                        ))}
                      </ul>
                    </details>
                  )}
                </div>
              </li>
            );
          })}
        </ol>

        {certs.length > 0 && (
          <div className="mt-8 grid gap-x-10 gap-y-3 md:grid-cols-[10rem_1fr]">
            <h3 className="font-mono text-[0.8125rem] text-muted md:pt-1.5">Certifications</h3>
            <ul className="flex flex-wrap gap-2">
              {certs.map((c) => (
                <li key={c.name} className="rounded-full border border-rule bg-card px-3 py-1.5 text-[0.875rem] leading-snug">
                  <span className="font-semibold">{c.name}</span>
                  <span className="text-muted">
                    {" "}
                    · {c.issuer} · {String(c.year)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
