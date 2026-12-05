import { languages, skills, type Skill } from "@/content/home";
import { SectionLabel } from "@/components/ui/SectionLabel";

// Accent per card, cycled, so the grid reads as a set of distinct groups.
const ACCENTS = ["bg-cobalt", "bg-amber", "bg-leaf", "bg-ink"];

const SPAN: Record<number, string> = {
  0: "sm:col-span-2 xl:col-span-2",
  3: "xl:col-span-3",
  4: "xl:col-span-3",
};

function Chip({ s, size = "sm" }: { s: Skill; size?: "sm" | "md" }) {
  const primary = s.note === "primary";
  return (
    <li
      className={`rounded-full border font-mono leading-none ${
        size === "md" ? "px-3.5 py-2 text-[0.8125rem]" : "px-2.5 py-1 text-[0.75rem]"
      } ${primary ? "border-ink bg-amber" : "border-rule bg-paper"}`}
    >
      {s.name}
      {s.note && <span className={primary ? "" : "text-muted"}> · {s.note}</span>}
    </li>
  );
}

/** Technical skills from the CV: languages as a row, then one outlined card per area. */
export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="section-y border-t-[1.5px] border-ink">
      <div className="shell">
        <SectionLabel>Skills</SectionLabel>
        <div className="mt-6 flex flex-wrap items-end justify-between gap-8">
          <h2 id="skills-title" className="t-h2 max-w-[14ch]">
            The <span className="text-cobalt">toolkit.</span>
          </h2>
          <div className="flex flex-wrap items-center gap-3">
            <p className="t-label">Languages</p>
            <ul aria-label="Programming languages" className="flex flex-wrap gap-2">
              {languages.map((s) => (
                <Chip key={s.name} s={s} size="md" />
              ))}
            </ul>
          </div>
        </div>

        {/* Five cards: three across, then two across on wide screens; first card spans the row on tablets. */}
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-6">
          {skills.map((g, i) => (
            <li
              key={g.title}
              className={`ink-card ink-card-hover flex flex-col p-6 lg:p-7 ${SPAN[i] ?? "xl:col-span-2"}`}
            >
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className={`size-3.5 shrink-0 rounded-full border-[1.5px] border-ink ${ACCENTS[i % ACCENTS.length]}`}
                />
                <h3 className="t-h3">{g.title}</h3>
              </div>
              <ul aria-label={`${g.title} skills`} className="mt-5 flex flex-wrap gap-1.5">
                {g.items.map((s) => (
                  <Chip key={s.name} s={s} />
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
