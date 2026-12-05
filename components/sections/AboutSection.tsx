import { about } from "@/content/about";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { TodoText } from "@/components/ui/Todo";
import { asset } from "@/lib/site";
import { isTodo } from "@/lib/todo";
import { PortraitSwap } from "./PortraitSwap";

/**
 * Short professional story on the homepage. The headshot turns into the illustrated portrait
 * on hover/tap; the illustration also leads the /about page.
 */
export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-title" className="section-y border-t-[1.5px] border-ink">
      <div className="shell grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <PortraitSwap
            photo={{ src: asset(about.homePhoto.src), alt: about.homePhoto.alt }}
            illustration={{
              src: asset(isTodo(about.photo.src) ? "" : about.photo.src),
              alt: isTodo(about.photo.alt) ? "" : about.photo.alt,
            }}
          />
        </div>

        <div className="lg:col-span-8">
          <SectionLabel>About</SectionLabel>
          <h2 id="about-title" className="t-h2 mt-6 max-w-[14ch]">
            <TodoText value={about.homeHeading} />
          </h2>
          <p className="t-lead measure mt-8">
            <TodoText value={about.teaser} />
          </p>
          <div className="mt-9">
            <ButtonLink href="/about/">More about me</ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
