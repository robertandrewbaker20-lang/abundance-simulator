import fs from "node:fs";
import path from "node:path";

const dir = path.join(process.cwd(), "content", "whats-new");
if (!fs.existsSync(dir)) {
  console.error("content/whats-new is missing");
  process.exit(1);
}

let failed = false;
for (const name of fs.readdirSync(dir)) {
  if (!name.endsWith(".md") || name.startsWith("_")) continue;
  const raw = fs.readFileSync(path.join(dir, name), "utf8");
  const date = raw.match(/^date:\s*(\d{4}-\d{2}-\d{2})\s*$/m);
  const source = /https?:\/\/\S+/.test(raw);
  if (!date || !source) {
    console.error(`${name} needs a date and at least one source link`);
    failed = true;
  }
}

if (failed) process.exit(1);
console.log("What's New posts checked");
