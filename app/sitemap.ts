import type { MetadataRoute } from "next";
import { caseStudies } from "@/content/caseStudies";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/about/`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteUrl}/projects/`, changeFrequency: "monthly", priority: 0.6 },
    ...caseStudies.map((c) => ({ url: `${siteUrl}/work/${c.slug}/`, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
