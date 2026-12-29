import fs from "node:fs";
import path from "node:path";
import { rfc822 } from "./feed-date.mjs";

const dir = path.join(process.cwd(), "content", "whats-new");
const posts = fs.existsSync(dir)
  ? fs
      .readdirSync(dir)
      .filter((name) => name.endsWith(".md") && !name.startsWith("_"))
      .map((name) => {
        const raw = fs.readFileSync(path.join(dir, name), "utf8");
        const title = raw.match(/^title:\s*(.+)$/m)?.[1]?.trim() ?? name;
        const date = raw.match(/^date:\s*(.+)$/m)?.[1]?.trim() ?? "";
        return { name: name.replace(/\.md$/, ""), title, date };
      })
  : [];

const items = posts
  .map(
    (post) => `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>https://abundance-simulator.vercel.app/whats-new/${escapeXml(post.name)}/</link>
      <pubDate>${escapeXml(rfc822(post.date))}</pubDate>
      <guid>https://abundance-simulator.vercel.app/whats-new/${escapeXml(post.name)}/</guid>
    </item>`,
  )
  .join("\n");

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Abundance Simulator — What's New</title>
    <link>https://abundance-simulator.vercel.app/whats-new/</link>
    <description>Checked notes on what changed.</description>
${items}
  </channel>
</rss>
`;

fs.mkdirSync(path.join(process.cwd(), "public"), { recursive: true });
fs.writeFileSync(path.join(process.cwd(), "public", "feed.xml"), xml);

function escapeXml(value) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}
