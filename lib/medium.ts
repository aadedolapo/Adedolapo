import { readFileSync } from "node:fs";
import { join } from "node:path";
import { about } from "@/content/about";

export type Post = { title: string; date: string; href: string; summary: string };

/** How many posts the About page shows. */
const SHOW = 2;

/**
 * Recent Medium posts, read at build time. scripts/fetch-medium.mjs saves the live feed before
 * each build (and the deploy workflow rebuilds daily). If that file is missing, the hand-written
 * list in content/about.ts is used. A hand-written summary wins over the feed's for the same post.
 */
export function recentWriting(): readonly Post[] {
  let posts: Post[] = [];
  try {
    posts = JSON.parse(readFileSync(join(process.cwd(), ".generated/medium.json"), "utf8")) as Post[];
  } catch {
    // No saved feed: fall back below.
  }
  if (posts.length === 0) return about.writing.slice(0, SHOW);
  const manual = new Map(about.writing.map((w) => [w.href, w.summary]));
  return posts.slice(0, SHOW).map((p) => ({ ...p, summary: manual.get(p.href) ?? p.summary }));
}
