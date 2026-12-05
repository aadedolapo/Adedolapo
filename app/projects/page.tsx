import type { Metadata } from "next";
import { projectGroups } from "@/content/projects";
import { profile } from "@/content/profile";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TagList } from "@/components/ui/Tag";

export const metadata: Metadata = {
  title: "Projects",
  description: `More projects by ${profile.name}: machine learning apps, data dashboards, hackathons and practice work on GitHub.`,
  alternates: { canonical: "./" },
};

const ACCENTS = ["bg-cobalt", "bg-amber", "bg-leaf", "bg-ink"];

export default function ProjectsPage() {
  return (
    <div className="shell section-y">
      <SectionLabel>Projects</SectionLabel>
      <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
        <h1 className="t-h2 max-w-[12ch]">
          More things <span className="text-cobalt">I’ve built.</span>
        </h1>
        <p className="measure max-w-[44ch] text-muted">
          Personal projects, coursework and hackathons from my GitHub. Each card links to its repository.
        </p>
      </div>

      {projectGroups.map((g, gi) => (
        <section key={g.title} aria-labelledby={`group-${gi}`} className="mt-16 lg:mt-20">
          <div className="flex items-baseline gap-3 border-b-[1.5px] border-ink pb-4">
            <span
              aria-hidden="true"
              className={`size-3.5 shrink-0 translate-y-[-2px] rounded-full border-[1.5px] border-ink ${ACCENTS[gi % ACCENTS.length]}`}
            />
            <h2 id={`group-${gi}`} className="t-h3 text-[clamp(1.5rem,1.2rem+1vw,2.1rem)]">
              {g.title}
            </h2>
            <p className="ml-auto hidden text-muted sm:block">{g.intro}</p>
          </div>
          <ul className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {g.items.map((p) => (
              <li key={p.repo} className="ink-card ink-card-hover flex flex-col p-6 lg:p-7">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="t-h3 text-[1.25rem]">{p.name}</h3>
                  {p.note && <span className="pill shrink-0 bg-amber/40">{p.note}</span>}
                </div>
                <p className="mt-3 text-[0.9688rem] leading-relaxed text-muted">{p.summary}</p>
                <div className="mt-auto pt-5">
                  <TagList items={p.tags} label={`${p.name} tags`} />
                  <a
                    href={p.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link mt-4 inline-flex items-center gap-1 text-[0.9375rem] font-semibold"
                  >
                    Repository<span aria-hidden="true">↗</span>
                    <span className="sr-only"> for {p.name} (opens in a new tab)</span>
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <div className="mt-20 flex flex-wrap gap-3">
        <ButtonLink href="/#work">Back to selected work</ButtonLink>
        <ButtonLink href={profile.github} variant="secondary" external>
          All repositories on GitHub
        </ButtonLink>
      </div>
    </div>
  );
}
