import path from "node:path";
import { describe, expect, it } from "vitest";
import { listWhatsNew, parseWhatsNewPost } from "./whatsNew";
import { rfc822 } from "../../scripts/feed-date.mjs";

const fixtureDir = path.join(process.cwd(), "test", "fixtures", "whats-new");

describe("What's New", () => {
  it("keeps the live folder free of published posts", () => {
    expect(listWhatsNew()).toEqual([]);
  });

  it("reads the test fixture, including its Markdown source link", () => {
    const posts = listWhatsNew(fixtureDir);
    expect(posts).toHaveLength(1);
    expect(posts[0]?.title).toBe("Harbor note fixture");
    expect(posts[0]?.slug).toBe("harbor-note");
    expect(posts[0]?.happened).toContain("[example source](https://example.com/harbor-note)");
    expect(posts[0]?.sources).toContain("https://example.com/harbor-note");
  });

  it("rejects a note without a header block", () => {
    expect(() => parseWhatsNewPost("bad.md", "no header")).toThrow(/header block/);
  });

  it("writes RSS dates as RFC 822", () => {
    expect(rfc822("2026-12-28")).toBe("Mon, 28 Dec 2026 00:00:00 GMT");
  });
});
