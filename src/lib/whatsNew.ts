import fs from "node:fs";
import path from "node:path";

export type WhatsNewPost = {
  slug: string;
  title: string;
  date: string;
  status: string;
  short: string;
  happened: string;
  meaning: string;
  mustGoRight: string;
  tryHref: string;
  checked: string;
  sources: string[];
};

const DIR = path.join(process.cwd(), "content", "whats-new");

export function listWhatsNew(dir = DIR): WhatsNewPost[] {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((name) => name.endsWith(".md") && !name.startsWith("_"))
    .map((name) => parseWhatsNewPost(name, fs.readFileSync(path.join(dir, name), "utf8")))
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function latestWhatsNew(): WhatsNewPost | null {
  return listWhatsNew()[0] ?? null;
}

export function findWhatsNew(slug: string): WhatsNewPost | null {
  return listWhatsNew().find((post) => post.slug === slug) ?? null;
}

export function parseWhatsNewPost(filename: string, raw: string): WhatsNewPost {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) throw new Error(`${filename} needs a header block`);
  const header = match[1] ?? "";
  const body = match[2] ?? "";
  const field = (key: string) => header.match(new RegExp(`^${key}:\\s*(.+)$`, "m"))?.[1]?.trim() ?? "";
  const sources = [...body.matchAll(/https?:\/\/[^\s)]+/g)].map((item) => item[0]);
  return {
    slug: filename.replace(/\.md$/, ""),
    title: field("title"),
    date: field("date"),
    status: field("status"),
    short: section(body, "The short version"),
    happened: section(body, "What happened"),
    meaning: section(body, "What it could mean"),
    mustGoRight: section(body, "What has to go right"),
    tryHref: field("try"),
    checked: field("checked"),
    sources,
  };
}

function section(body: string, heading: string): string {
  const pattern = new RegExp(`## ${heading}\\n([\\s\\S]*?)(?=\\n## |$)`);
  return body.match(pattern)?.[1]?.trim() ?? "";
}
