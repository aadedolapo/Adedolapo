import { selectedWork } from "@/content/home";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TagList } from "@/components/ui/Tag";
import Link from "next/link";
import { caseStudyBySlug } from "@/content/caseStudies";
import { WorkMedia } from "@/components/work/WorkMedia";

export function SelectedWork() {
  return (
    <section id="work" aria-labelledby="work-title" className="section-y border-t-[1.5px] border-ink">
      <div className="shell">
        <SectionLabel>Selected work</SectionLabel>
        <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
          <h2 id="work-title" className="t-h2 max-w-[13ch]">
            Systems built around <span className="text-cobalt">difficult data.</span>
          </h2>
          <p className="measure max-w-[40ch] text-muted">
            Full case studies follow with methods and architecture.
          </p>
        </div>

        <ul className="mt-14 grid gap-7 md:grid-cols-2 xl:grid-cols-3">
          {selectedWork.map((p, i) => (
            <li key={p.slug} data-demo-card className="ink-card ink-card-hover flex flex-col p-3">
              <WorkMedia project={p} slug={p.slug} index={i} mode="hover" />
              <div className="flex flex-1 flex-col px-2 pt-5 pb-2">
                <p className="t-label normal-case tracking-normal">
                  {p.discipline} · {p.context}
                </p>
                <h3 className="t-h3 mt-2">{p.title}</h3>
                <p className="mt-3 text-[0.9688rem] leading-relaxed text-muted">{p.summary}</p>
                <div className="mt-auto pt-5">
                  {p.private ? (
                    <p className="text-[0.9375rem] leading-relaxed text-ink/85">
                      More detail once the patent is published.
                    </p>
                  ) : (
                    <TagList items={p.stack} label={`${p.title} stack`} />
                  )}
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    {p.repo && (
                      <a
                        href={p.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-10 items-center gap-1.5 rounded-full border-[1.5px] border-ink bg-amber px-4 text-sm font-semibold shadow-[3px_3px_0_var(--color-ink)]"
                      >
                        Code on GitHub<span aria-hidden="true">↗</span>
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    )}
                    {caseStudyBySlug(p.slug) && (
                      <Link
                        href={`/work/${p.slug}/`}
                        className="inline-flex min-h-10 items-center gap-1.5 rounded-full border-[1.5px] border-ink bg-card px-4 text-sm font-semibold shadow-[3px_3px_0_var(--color-ink)] transition-[transform,box-shadow] duration-150 hover:-translate-x-px hover:-translate-y-px hover:shadow-[4px_4px_0_var(--color-ink)]"
                      >
                        Read case study<span aria-hidden="true">→</span>
                        <span className="sr-only">: {p.title}</span>
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-12 flex justify-center">
          <ButtonLink href="/projects/" variant="secondary">
            See more projects
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
