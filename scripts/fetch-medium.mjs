// Runs before every build (npm "prebuild"). Reads the public Medium feed and saves the latest
// posts to .generated/medium.json, which the About page reads. If Medium can't be reached,
// it leaves any existing file alone and the page falls back to the list in content/about.ts.
// No dependencies: the feed is simple, well-formed RSS.
import { mkdir, writeFile } from "node:fs/promises";

const FEED = "https://medium.com/feed/@theadedolapo";
const OUT = ".generated/medium.json";
const KEEP = 3;

const decode = (s) =>
  s
    .replace(/^<!\[CDATA\[|\]\]>$/g, "")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&");

const text = (html) => decode(html.replace(/<[^>]+>/g, "")).replace(/\s+/g, " ").trim();
const tag = (xml, name) => xml.match(new RegExp(`<${name}>([\\s\\S]*?)</${name}>`))?.[1]?.trim() ?? "";

/** A short summary in the author's own words: the post's subtitle if it has one, else its opening paragraph. */
function summarise(html, title) {
  const first = html.match(/^\s*<(h3|h4)>([\s\S]*?)<\/\1>/);
  const subtitle = first ? text(first[2]) : "";
  if (subtitle && subtitle.toLowerCase().replace(/\W/g, "") !== title.toLowerCase().replace(/\W/g, "")) return subtitle;
  const para = [...html.matchAll(/<p>([\s\S]*?)<\/p>/g)].map((m) => text(m[1])).find((p) => p.length > 60) ?? "";
  if (para.length <= 200) return para;
  return para.slice(0, para.lastIndexOf(" ", 197)).replace(/[,.;:]$/, "") + "…";
}

try {
  const res = await fetch(FEED, { signal: AbortSignal.timeout(15000), headers: { "user-agent": "portfolio-build" } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const xml = await res.text();
  const posts = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].slice(0, KEEP).map(([, item]) => {
    const title = decode(tag(item, "title"));
    const href = decode(tag(item, "link")).split("?")[0];
    const date = new Date(tag(item, "pubDate")).toLocaleDateString("en-GB", { month: "short", year: "numeric", timeZone: "UTC" });
    return { title, date, href, summary: summarise(decode(tag(item, "content:encoded")), title) };
  });
  if (posts.length === 0 || posts.some((p) => !p.title || !p.href.startsWith("https://medium.com/"))) {
    throw new Error("feed had no usable posts");
  }
  await mkdir(".generated", { recursive: true });
  await writeFile(OUT, JSON.stringify(posts, null, 2) + "\n");
  console.log(`medium: saved ${posts.length} posts (latest: ${posts[0].title})`);
} catch (err) {
  console.warn(`medium: could not read the feed (${err.message}); using the fallback list`);
}
