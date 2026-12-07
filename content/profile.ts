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
  medium: "https://medium.com/@theadedolapo", // owner 2026-12-07
  // No public CV download (owner, 2026-12-05): "available on request" via email instead.
} as const;

// Proposed in the brief (§2.1); awaiting owner approval before launch.
export const hero = {
  // DRAFT COPY (2026-12-06): commercial framing (owner). Built only from facts already on the site.
  support:
    "I’m a data scientist and ML engineer who turns messy, complex data into models and tools that hold up in the real world, from first analysis to production. My background is in statistics and risk, and today I build deep-learning systems that train at scale on GPU clusters. I care about models that are measured honestly, explained clearly and deployed reliably.",
} as const;
