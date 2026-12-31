import fs from "node:fs";
import path from "node:path";

export type ChangelogEntry = {
  slug: string;
  date: string;
  title: string;
  credit: string;
  pr: string;
  changed: string;
  why: string;
  evidence: { href: string; label: string }[];
};

const DIR = path.join(process.cwd(), "content", "changelog");

export function listChangelog(dir = DIR): ChangelogEntry[] {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((name) => name.endsWith(".md") && !name.startsWith("_"))
    .map((name) => parseChangelogEntry(name, fs.readFileSync(path.join(dir, name), "utf8")))
    .sort((a, b) => b.date.localeCompare(a.date) || b.slug.localeCompare(a.slug));
}

export function parseChangelogEntry(filename: string, raw: string): ChangelogEntry {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) throw new Error(`${filename} needs a header block`);
  const header = match[1] ?? "";
  const body = match[2] ?? "";
  const field = (key: string) => header.match(new RegExp(`^${key}:\\s*(.*)$`, "m"))?.[1]?.trim() ?? "";
  return {
    slug: filename.replace(/\.md$/, ""),
    date: field("date"),
    title: field("title"),
    credit: field("credit"),
    pr: field("pr"),
    changed: section(body, "What changed"),
    why: section(body, "Why"),
    evidence: evidenceLinks(section(body, "Evidence")),
  };
}

function section(body: string, heading: string): string {
  const pattern = new RegExp(`## ${heading}\\n([\\s\\S]*?)(?=\\n## |$)`);
  return body.match(pattern)?.[1]?.trim() ?? "";
}

function evidenceLinks(block: string): { href: string; label: string }[] {
  const links: { href: string; label: string }[] = [];
  for (const match of block.matchAll(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g)) {
    links.push({ label: match[1] ?? match[2] ?? "", href: match[2] ?? "" });
  }
  if (links.length === 0) {
    for (const match of block.matchAll(/https?:\/\/[^\s)]+/g)) {
      links.push({ label: match[0], href: match[0] });
    }
  }
  return links;
}
