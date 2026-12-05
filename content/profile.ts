import type { Maybe } from "@/lib/todo";

export const profile = {
  name: "Dolapo Adebo",
  title: "Data Scientist & ML Engineer", // owner 2026-12-05 (was "Research Software Engineer")
  org: "The Rosalind Franklin Institute",
  location: "Oxford, UK",
  // Published on the previous site; reconfirm for the new one (CONTENT-INVENTORY §1).
  email: "kingsleyadebo@gmail.com",
  github: "https://github.com/aadedolapo",
  linkedin: "https://www.linkedin.com/in/dolapoadebo/" as Maybe<string>, // owner 2026-11-30
  // No public CV download (owner, 2026-12-05): "available on request" via email instead.
} as const;

// Proposed in the brief (§2.1); awaiting owner approval before launch.
export const hero = {
  // DRAFT COPY (2026-12-05): owner asked for 3–4 lines; built only from facts already on the site.
  support:
    "I build intelligent systems where scientific research, machine learning and software engineering meet, turning large, messy imaging data into models and tools people can rely on, from first exploration to deployment on HPC.",
} as const;
