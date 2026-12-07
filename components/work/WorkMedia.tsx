import type { Project } from "@/content/home";
import { ProjectArt } from "@/components/sections/ProjectArt";
import { DemoVideo } from "./DemoVideo";
import { JobRunArt } from "./JobRunArt";
import { ConfidentialArt } from "./ConfidentialArt";

/** Animated illustrations, for projects whose real work can't be shown. */
const ANIMATED: Record<string, { caption: string }> = {
  "distributed-training": {
    caption: "Illustration of a Slurm job’s life cycle, made for this site. Not output from real work.",
  },
};

/** The visual for a project: a real recording if there is one, else an animated or static illustration. */
export function WorkMedia({ project, slug, index, mode }: { project?: Project; slug: string; index: number; mode: "hover" | "auto" }) {
  if (project?.private) return <ConfidentialArt />;
  if (project?.demo) return <DemoVideo demo={project.demo} mode={mode} />;
  if (ANIMATED[slug]) return <JobRunArt mode={mode} />;
  return <ProjectArt slug={slug} index={index} />;
}

/** Caption for the case-study page, when the media needs one. */
export function workMediaCaption(project: Project | undefined, slug: string): string | undefined {
  return project?.demo?.caption ?? ANIMATED[slug]?.caption;
}
