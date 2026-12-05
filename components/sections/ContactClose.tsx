import { contact } from "@/content/home";
import { profile } from "@/content/profile";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Todo } from "@/components/ui/Todo";
import { isTodo } from "@/lib/todo";

export function ContactClose() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="shell pt-8 pb-20 lg:pb-28">
      <div className="grid gap-12 rounded-[2rem] border-[1.5px] border-ink bg-cobalt p-8 text-white shadow-[8px_8px_0_var(--color-ink)] sm:p-12 lg:grid-cols-12 lg:p-16">
        <div className="lg:col-span-7">
          <SectionLabel>{contact.label}</SectionLabel>
          <h2 id="contact-title" className="t-h2 mt-6 max-w-[16ch]">
            {contact.heading}
          </h2>
          <p className="measure mt-6 text-[1.125rem] leading-relaxed text-white/85">{contact.body}</p>
        </div>
        <div className="flex flex-col justify-end gap-8 lg:col-span-5">
          <a
            href={`mailto:${profile.email}`}
            className="text-[clamp(1.15rem,0.9rem+1vw,1.6rem)] font-semibold break-all underline decoration-white/40 underline-offset-4 hover:decoration-white"
          >
            {profile.email}
          </a>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href={`mailto:${profile.email}`}>Email me</ButtonLink>
            <ButtonLink href={profile.github} variant="secondary" external>
              GitHub
            </ButtonLink>
            {isTodo(profile.linkedin) ? (
              <Todo note={profile.linkedin.todo} />
            ) : (
              <ButtonLink href={profile.linkedin} variant="secondary" external>
                LinkedIn
              </ButtonLink>
            )}
          </div>
          <p className="text-[0.9375rem] text-white/85">CV available on request.</p>
        </div>
      </div>
    </section>
  );
}
