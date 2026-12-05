import { Hero } from "@/components/hero/Hero";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactClose } from "@/components/sections/ContactClose";
import { Education } from "@/components/sections/Education";
import { Experience } from "@/components/sections/Experience";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { Skills } from "@/components/sections/Skills";

// Order (owner, 2026-12-05) matches the nav: intro + focus areas (they drive the neuron, so they
// stay beside it) → about → skills → work → experience → education → contact.
export default function Home() {
  return (
    <>
      <Hero />
      <AboutSection />
      <Skills />
      <SelectedWork />
      <Experience />
      <Education />
      <ContactClose />
    </>
  );
}
