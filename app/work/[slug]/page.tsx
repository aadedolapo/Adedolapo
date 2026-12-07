import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { caseStudies, caseStudyBySlug } from "@/content/caseStudies";
import { profile } from "@/content/profile";
import { FlowDiagram } from "@/components/work/FlowDiagram";
import { WorkMedia, workMediaCaption } from "@/components/work/WorkMedia";
import { selectedWork } from "@/content/home";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TagList } from "@/components/ui/Tag";
import { Todo, TodoText } from "@/components/ui/Todo";
import { isTodo, type Maybe } from "@/lib/todo";

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = caseStudyBySlug(slug);
  if (!c) return {};
  return { title: c.title, description: c.summary, alternates: { canonical: "./" } };
}

const SECTIONS = [
  { id: "problem", label: "Problem" },
  { id: "context", label: "Context" },
  { id: "role", label: "My role" },
  { id: "approach", label: "Approach" },
  { id: "architecture", label: "Architecture" },
  { id: "implementation", label: "Implementation" },
  { id: "results", label: "Results" },
  { id: "lessons", label: "Lessons" },
] as const;

/** A section that disappears in production while its content is still owner-pending. */
function Block({ id, label, value }: { id: string; label: string; value: Maybe<string> | Maybe<string[]> | null }) {
  if (value === null) return null;
  if (isTodo(value) && process.env.NODE_ENV === "production" && process.env.STRICT_CONTENT !== "1") return null;
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-28 border-t border-rule pt-8">
      <h2 id={`${id}-h`} className="t-h3 text-[clamp(1.4rem,1.2rem+0.6vw,1.75rem)]">
        {label}
      </h2>
      {isTodo(value) ? (
        <div className="mt-4">
          <Todo note={value.todo} />
        </div>
      ) : Array.isArray(value) ? (
        <ul className="mt-4 space-y-3">
          {value.map((v) => (
            <li key={v} className="flex gap-3 leading-relaxed text-ink/85">
              <span aria-hidden="true" className="mt-[0.1em] text-cobalt">
                ✦
              </span>
              <span>{v}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="measure mt-4 leading-relaxed text-ink/85">{value}</p>
      )}
    </section>
  );
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = caseStudyBySlug(slug);
  if (!c) notFound();
  const index = selectedWork.findIndex((p) => p.slug === slug);
  const project = index < 0 ? undefined : selectedWork[index];
  const caption = workMediaCaption(project, c.slug);

  const values: Record<(typeof SECTIONS)[number]["id"], Maybe<string> | Maybe<string[]> | null> = {
    problem: c.problem,
    context: c.context,
    role: c.role,
    approach: c.approach,
    architecture: null,
    implementation: c.implementation,
    results: c.results,
    lessons: c.lessons,
  };
  const shown = SECTIONS.filter(
    (s) =>
      s.id === "architecture" ||
      (values[s.id] !== null && (!isTodo(values[s.id]) || process.env.NODE_ENV !== "production")),
  );

  return (
    <article className="shell section-y">
      {/* Header */}
      <div className="grid items-end gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <SectionLabel>Case study</SectionLabel>
          <h1 className="t-h2 mt-6 max-w-[16ch]">{c.title}</h1>
          <p className="t-lead measure mt-6">{c.summary}</p>
        </div>
        <div className="lg:col-span-5">
          <figure className="ink-card p-2.5 lg:rotate-1">
            <WorkMedia project={project} slug={c.slug} index={index < 0 ? 0 : index} mode="auto" />
            {caption && (
              <figcaption className="px-1.5 pt-2.5 pb-1 text-[0.8125rem] leading-snug text-muted">{caption}</figcaption>
            )}
          </figure>
        </div>
      </div>

      <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Fact card: sticky on large screens */}
        <aside className="lg:col-span-4">
          <div className="ink-card p-6 lg:sticky lg:top-[calc(var(--nav-h)+1.5rem)] lg:p-7">
            <dl className="space-y-4">
              {(
                [
                  ["Type", c.facts.type],
                  ["Role", c.facts.role],
                  ["When", c.facts.when],
                  ...(c.facts.status ? ([["Status", c.facts.status]] as const) : []),
                ] as const
              )
                .filter(([, v]) => !isTodo(v) || process.env.NODE_ENV !== "production")
                .map(([k, v]) => (
                <div key={k}>
                  <dt className="t-label">{k}</dt>
                  <dd className="mt-0.5 font-semibold">
                    <TodoText value={v} />
                  </dd>
                </div>
              ))}
              <div>
                <dt className="t-label">Stack</dt>
                <dd className="mt-2">
                  <TagList items={c.facts.stack} label={`${c.title} stack`} />
                </dd>
              </div>
            </dl>

            {c.links.length > 0 && (
              <div className="mt-6 flex flex-col items-start gap-2.5 border-t border-rule pt-5">
                {c.links.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="link font-semibold">
                    {l.label}
                    <span aria-hidden="true"> ↗</span>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ))}
              </div>
            )}

            <nav aria-label="On this page" className="mt-6 hidden border-t border-rule pt-5 lg:block">
              <p className="t-label">On this page</p>
              <ol className="mt-3 space-y-1.5 text-[0.9375rem]">
                {shown.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="text-muted transition-colors hover:text-cobalt">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </div>
        </aside>

        {/* Story */}
        <div className="space-y-12 lg:col-span-8">
          <Block id="problem" label="Problem" value={c.problem} />
          <Block id="context" label="Context" value={c.context} />
          <Block id="role" label="My role" value={c.role} />
          <Block id="approach" label="Approach" value={c.approach} />
          <section id="architecture" aria-labelledby="architecture-h" className="scroll-mt-28 border-t border-rule pt-8">
            <h2 id="architecture-h" className="t-h3 text-[clamp(1.4rem,1.2rem+0.6vw,1.75rem)]">
              Architecture
            </h2>
            <div className="mt-5">
              <FlowDiagram caption={c.architecture.caption} steps={c.architecture.steps} />
            </div>
          </section>
          <Block id="implementation" label="Implementation" value={c.implementation} />
          <Block id="results" label="Results" value={c.results} />
          <Block id="lessons" label="Lessons" value={c.lessons} />
        </div>
      </div>

      <div className="mt-20 flex flex-wrap gap-3">
        <ButtonLink href="/#work">Back to selected work</ButtonLink>
        <ButtonLink href="/projects/" variant="secondary">
          More projects
        </ButtonLink>
        <ButtonLink href={`mailto:${profile.email}`} variant="secondary">
          Ask me about it
        </ButtonLink>
      </div>
    </article>
  );
}
