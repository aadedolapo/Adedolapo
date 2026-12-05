import { experience } from "@/content/home";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TagList } from "@/components/ui/Tag";

const KIND_LABEL = { role: null, "open-source": "Open source", teaching: "Teaching" } as const;

/** Roles and contributions as a timeline of outlined cards, newest first. */
export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="section-y border-t-[1.5px] border-ink">
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-[calc(var(--nav-h)+2rem)]">
            <SectionLabel>Experience</SectionLabel>
            <h2 id="experience-title" className="t-h2 mt-6 max-w-[10ch]">
              Where I’ve <span className="text-cobalt">built things.</span>
            </h2>
          </div>
        </div>

        <ol className="relative space-y-8 lg:col-span-8">
          {/* timeline rail */}
          <span aria-hidden="true" className="absolute top-4 bottom-4 left-[11px] hidden w-[1.5px] bg-ink sm:block" />
          {experience.map((e) => {
            const kind = KIND_LABEL[e.kind ?? "role"];
            return (
              <li key={`${e.period}-${e.title}`} className="relative sm:pl-12">
                <span
                  aria-hidden="true"
                  className={`absolute top-8 left-0 hidden size-6 rounded-full border-[1.5px] border-ink sm:block ${
                    e.current ? "bg-leaf" : "bg-card"
                  }`}
                />
                <article
                  className={`ink-card p-7 lg:p-9 ${e.current ? "shadow-[7px_7px_0_var(--color-cobalt)]" : ""}`}
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="pill">{e.period}</span>
                    {e.current && <span className="pill bg-leaf/20">Current</span>}
                    {kind && <span className="pill bg-amber/30">{kind}</span>}
                  </div>
                  <h3 className="t-h3 mt-5 text-[clamp(1.4rem,1.2rem+0.7vw,1.85rem)]">{e.title}</h3>
                  <p className="mt-1 font-medium text-cobalt">{e.org}</p>
                  {e.context && <p className="mt-2 text-[0.9375rem] text-muted">{e.context}</p>}
                  <ul className="mt-5 space-y-3">
                    {e.points.map((p) => (
                      <li key={p} className="flex gap-3 text-[0.9844rem] leading-relaxed text-ink/85">
                        <span aria-hidden="true" className="mt-[0.15em] text-cobalt">
                          ✦
                        </span>
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6">
                    <TagList items={e.tags} label={`${e.title} tools`} />
                  </div>
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
