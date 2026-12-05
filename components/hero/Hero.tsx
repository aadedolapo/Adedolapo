import { disciplines } from "@/content/home";
import { hero, profile } from "@/content/profile";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { DisciplineCards } from "./DisciplineCards";
import { PlateFallback } from "./PlateFallback";
import { PlateFigure } from "./PlateFigure";

/**
 * One-screen intro: text left, the 3D neuron card right (about 50/50). Directly below, the
 * three discipline cards; hovering or tapping one morphs the neuron to that stage, and it
 * cycles A → B → C on its own otherwise. No scroll-pinning.
 * DESIGN-SYSTEM §8, "Specimen Paper" revision 2 (2026-12-05).
 */
export function Hero() {
  return (
    <>
      <section aria-labelledby="hero-title" className="shell">
        <div className="grid items-center gap-x-14 gap-y-10 py-10 lg:min-h-[calc(100svh-var(--nav-h))] lg:grid-cols-2 lg:py-12">
          <div>
            <p className="pill">
              <span aria-hidden="true" className="size-2 rounded-full bg-leaf" />
              {profile.title}
            </p>
            <h1 id="hero-title" className="t-display mt-7">
              <span className="block">I’m</span>
              <span className="block text-cobalt">{profile.name}.</span>
            </h1>
            <p className="t-lead measure mt-7 max-w-[52ch] lg:text-[clamp(1.125rem,0.85rem+0.5vw,1.375rem)]">
              {hero.support}
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <ButtonLink href="#work">View work</ButtonLink>
              <SocialLinks className="ml-1" />
            </div>
          </div>

          <div className="relative aspect-square w-full overflow-hidden rounded-[2rem] border-[1.5px] border-ink bg-obsidian shadow-[8px_8px_0_var(--color-cobalt)] sm:aspect-[1.1] lg:aspect-auto lg:h-[min(calc(100svh-var(--nav-h)-6rem),46rem)] lg:-rotate-[1.5deg] lg:shadow-[12px_12px_0_var(--color-cobalt)]">
            <PlateFigure className="absolute inset-0">
              <PlateFallback />
            </PlateFigure>
            <span aria-hidden="true" className="pill absolute top-4 left-4 z-10 bg-amber">
              <span className="hidden md:inline">Hover a card below to explore</span>
              <span className="md:hidden">Tap a card below to explore</span>
            </span>
          </div>
        </div>
      </section>

      <section id="focus" aria-labelledby="focus-title" className="shell pt-4 pb-6 lg:pt-0">
        <SectionLabel id="focus-title">
          Focus areas
        </SectionLabel>
        <div className="mt-8">
          <DisciplineCards items={disciplines} />
        </div>
      </section>
    </>
  );
}
