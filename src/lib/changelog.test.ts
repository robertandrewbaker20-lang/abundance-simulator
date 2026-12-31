import path from "node:path";
import { describe, expect, it } from "vitest";
import { listChangelog, parseChangelogEntry } from "./changelog";

describe("corrections log", () => {
  it("reads the launch entry from the repo", () => {
    const entries = listChangelog();
    expect(entries.length).toBeGreaterThan(0);
    expect(entries[0]?.title).toMatch(/challenge/i);
    expect(entries[0]?.changed).toMatch(/Challenge this/);
    expect(entries[0]?.evidence[0]?.href).toMatch(/^https:/);
  });

  it("parses credit, pull request, and evidence links", () => {
    const entry = parseChangelogEntry(
      "sample.md",
      `---
date: 2026-12-31
title: Sample
credit: suggested by a visitor
pr: https://github.com/example/repo/pull/1
---

## What changed

A figure was corrected.

## Why

The source said otherwise.

## Evidence

- [Example](https://example.com/source)
`,
    );
    expect(entry.credit).toBe("suggested by a visitor");
    expect(entry.pr).toBe("https://github.com/example/repo/pull/1");
    expect(entry.evidence).toEqual([{ label: "Example", href: "https://example.com/source" }]);
  });

  it("ignores template files", () => {
    const dir = path.join(process.cwd(), "content", "changelog");
    expect(listChangelog(dir).every((entry) => !entry.slug.startsWith("_"))).toBe(true);
  });
});
