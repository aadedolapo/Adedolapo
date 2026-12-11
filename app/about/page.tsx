import type { Metadata } from "next";
import { about } from "@/content/about";
import { profile } from "@/content/profile";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Todo, TodoText } from "@/components/ui/Todo";
import { isTodo } from "@/lib/todo";
import { asset } from "@/lib/site";
import { recentWriting } from "@/lib/medium";

export const metadata: Metadata = {
  title: "About",
  description: `About ${profile.name}: background, interests outside work, side projects and writing.`,
  alternates: { canonical: "./" },
};

export default function AboutPage() {
  const { photo } = about;
  const writing = recentWriting();
  return (
    <section aria-labelledby="about-title" className="section-y">
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Portrait: sticky on large screens while the story scrolls */}
        <figure className="lg:col-span-5">
          <div className="lg:sticky lg:top-[calc(var(--nav-h)+3rem)]">
            <div className="ink-card relative aspect-square w-full max-w-md overflow-hidden bg-[#f4f2ee] lg:-rotate-2">
              {isTodo(photo.src) ? (
                <div className="flex h-full items-center justify-center p-6">
                  <Todo note={photo.src.todo} />
                </div>
              ) : (
                // Static export with unoptimised images, so a plain <img> is the honest choice.
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={asset(photo.src)}
                  alt={isTodo(photo.alt) ? "" : photo.alt}
                  className="h-full w-full object-cover"
                />
              )}
            </div>
            {isTodo(photo.alt) && (
              <figcaption className="mt-3">
                <Todo note={photo.alt.todo} />
              </figcaption>
            )}
          </div>
        </figure>

        <div className="lg:col-span-7">
          <SectionLabel>About</SectionLabel>
          <h1 id="about-title" className="t-h2 mt-6 max-w-[16ch]">
            <TodoText value={about.heading} />
          </h1>

          <div className="mt-8 space-y-5">
            {about.bio.map((p, i) => (
              <p key={i} className="t-lead measure">
                <TodoText value={p} />
              </p>
            ))}
          </div>

          <section aria-labelledby="outside-title" className="ink-card mt-14 p-7 lg:p-9">
            <h2 id="outside-title" className="t-h3">
              Outside work
            </h2>
            <ul className="mt-6 space-y-3">
              {about.outsideWork.map((item, i) => (
                <li key={i} className="measure flex gap-3">
                  <span aria-hidden="true" className="text-cobalt">
                    —
                  </span>
                  <span>
                    <TodoText value={item} />
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="side-title" className="ink-card mt-14 p-7 lg:p-9">
            <h2 id="side-title" className="t-h3">
              Side projects
            </h2>
            {isTodo(about.sideProjects) ? (
              <div className="mt-6">
                <Todo note={about.sideProjects.todo} />
              </div>
            ) : (
              <ul className="mt-6 grid gap-5 sm:grid-cols-2">
                {about.sideProjects.map((p) => (
                  <li key={p.title} className="flex flex-col rounded-2xl border-[1.5px] border-ink bg-paper p-6">
                    <h3 className="t-h3">{p.title}</h3>
                    <p className="mt-3 text-muted">{p.summary}</p>
                    {p.href && (
                      <a className="link mt-4 text-[0.9375rem]" href={p.href} target="_blank" rel="noopener noreferrer">
                        View project<span aria-hidden="true"> ↗</span>
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-6">
              <ButtonLink href="/projects/" variant="secondary">
                All projects
              </ButtonLink>
            </div>
          </section>

          {writing.length > 0 && (
            <section aria-labelledby="writing-title" className="ink-card mt-14 p-7 lg:p-9">
              <h2 id="writing-title" className="t-h3">
                Recent writing
              </h2>
              <ul className="mt-6 space-y-5">
                {writing.map((w) => (
                  <li key={w.href} className="rounded-2xl border-[1.5px] border-ink bg-paper p-6">
                    <p className="t-label normal-case tracking-normal">Medium · {w.date}</p>
                    <h3 className="mt-2 text-[1.125rem] font-semibold leading-snug">
                      <a className="link" href={w.href} target="_blank" rel="noopener noreferrer">
                        {w.title}
                        <span aria-hidden="true"> ↗</span>
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </h3>
                    <p className="measure mt-3 text-muted">{w.summary}</p>
                  </li>
                ))}
              </ul>
              <a
                className="link mt-6 inline-block text-[0.9375rem] font-semibold"
                href={profile.medium}
                target="_blank"
                rel="noopener noreferrer"
              >
                More on Medium<span aria-hidden="true"> ↗</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </section>
          )}

          <div className="mt-16 flex flex-wrap gap-3">
            <ButtonLink href="/#work">Selected work</ButtonLink>
            <ButtonLink href="/#contact" variant="secondary">
              Get in touch
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
