import { expect, test, type Page } from "@playwright/test";

async function morphOf(page: Page): Promise<number> {
  return page.locator(".cityscape").evaluate((element) => {
    return Number(getComputedStyle(element).getPropertyValue("--morph"));
  });
}

async function setRange(page: Page, name: RegExp, value: string) {
  const slider = page.getByRole("slider", { name });
  await slider.evaluate((element, next: string) => {
    const input = element as HTMLInputElement;
    const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value")?.set;
    setter?.call(input, next);
    input.dispatchEvent(new Event("input", { bubbles: true }));
    input.dispatchEvent(new Event("change", { bubbles: true }));
  }, value);
}

test("guided flow reaches free play and the city starts in 2026", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Abundance Simulator" })).toBeVisible();
  await expect(page.locator("video")).toHaveCount(0);
  await page.getByRole("button", { name: "Start the 2035 Decisions" }).click();
  await expect(page.getByRole("heading", { name: "Solar & Batteries Share" })).toBeVisible();
  await expect(page.locator(".cityscape")).toHaveAttribute("data-scene", "present");
  const start = await morphOf(page);
  expect(start).toBeCloseTo(0.5, 2);

  await page.getByRole("button", { name: "Bold Abundance" }).click();
  await expect.poll(() => morphOf(page)).not.toBeCloseTo(start, 2);

  for (let step = 0; step < 5; step += 1) {
    await page.getByRole("button", { name: "Next decision" }).click();
    await page.getByRole("button", { name: "Bold Abundance" }).click();
  }
  await page.getByRole("button", { name: "Open Free Play" }).click();
  await expect(page.getByRole("heading", { name: "Move any lever" })).toBeVisible();
});

test("skip to free play and morph with a slider and both presets", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Jump straight to Free Play" }).click();
  await expect(page.getByRole("heading", { name: "Move any lever" })).toBeVisible();
  await expect(page.getByRole("radio", { name: /^Mix/ })).toBeChecked();
  await expect(page.getByText("Illustration Model — Not a Forecast")).toHaveCount(1);
  const before = await morphOf(page);
  await setRange(page, /Solar & Batteries Share/, "85");
  await expect.poll(() => morphOf(page)).not.toBeCloseTo(before, 2);

  await page.getByRole("button", { name: "Golden Abundance 2035" }).click();
  await expect(page.locator(".cityscape")).toHaveAttribute("data-scene", "abundance");
  await expect.poll(() => morphOf(page)).toBeGreaterThan(0.8);

  await page.getByRole("button", { name: "High-Tech Dystopia" }).click();
  await expect(page.locator(".cityscape")).toHaveAttribute("data-scene", "dystopia");
  await expect.poll(() => morphOf(page)).toBeLessThan(0.05);
});

test("myth-busters shows six cards and learn the basics opens", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Myth-Busters" }).click();
  const myths = page.getByRole("dialog", { name: "Myth-Busters" });
  await expect(myths).toBeVisible();
  await expect(myths.locator(".myth-card")).toHaveCount(6);
  await expect(myths.getByText("17.5 billion gallons")).toBeVisible();
  await expect(myths.getByText(/0\.36 L\/kWh/)).toBeVisible();
  await expect(myths.locator(".placeholder")).toHaveCount(0);
  await expect(myths.getByText(/Kepler Communications launched 10 optical-relay satellites/)).toBeVisible();
  await expect(myths.getByRole("link", { name: "Lawrence Berkeley National Laboratory, Dec 2024" })).toHaveAttribute(
    "href",
    "https://eta-publications.lbl.gov/sites/default/files/2024-12/us_data_center_energy_usage_report_lbnl-2001637.pdf",
  );
  await myths.getByRole("button", { name: "Close" }).click();

  await page.getByRole("button", { name: "Learn the Basics" }).click();
  const learn = page.getByRole("dialog", { name: "Learn the Basics" });
  await expect(learn).toBeVisible();
  await expect(learn.getByRole("heading", { name: "Real stuff vs. paper dollars" })).toBeVisible();
  await expect(learn.getByRole("heading", { name: "Glossary" })).toBeVisible();
});

test("guided reload keeps the choice pressed and the next step enabled", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Start the 2035 Decisions" }).click();
  await page.getByRole("button", { name: "Bold Abundance" }).click();
  await expect(page.getByRole("button", { name: "Next decision" })).toBeEnabled();
  await expect.poll(() => page.url()).toContain("solar=80");
  await page.reload();
  await expect(page.getByRole("button", { name: "Bold Abundance" })).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("button", { name: "Next decision" })).toBeEnabled();
});

test("view changes move focus to the new heading", async ({ page }) => {
  await page.goto("/");
  expect(new URL(page.url()).search).toBe("");
  await page.getByRole("button", { name: "Start the 2035 Decisions" }).click();
  await expect(page.getByRole("heading", { name: "Solar & Batteries Share" })).toBeFocused();
  await page.getByRole("button", { name: "Bold Abundance" }).click();
  await page.getByRole("button", { name: "Next decision" }).click();
  await expect(page.getByRole("heading", { name: "Robot & AI Adoption" })).toBeFocused();
});

test("a shared link keeps unknown params and the hash", async ({ page }) => {
  await page.goto("/?utm_source=newsletter#notes");
  expect(new URL(page.url()).searchParams.get("utm_source")).toBe("newsletter");
  await page.getByRole("button", { name: "Jump straight to Free Play" }).click();
  await expect(page.getByRole("heading", { name: "Move any lever" })).toBeVisible();
  const url = new URL(page.url());
  expect(url.searchParams.get("utm_source")).toBe("newsletter");
  expect(url.hash).toBe("#notes");
  expect(url.searchParams.get("view")).toBe("free");
  await expect(page.getByText("Starting from Present Day 2026.")).toBeVisible();
});

test("phone width does not scroll sideways", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 780 });
  await page.goto("/");
  await expectNoHorizontalScroll(page);
  await page.getByRole("button", { name: "Start the 2035 Decisions" }).click();
  await expectNoHorizontalScroll(page);
  const strip = await page.locator(".stage-visual").boundingBox();
  expect(strip).not.toBeNull();
  expect(strip!.height).toBeGreaterThanOrEqual(176);
  expect(strip!.height).toBeLessThanOrEqual(210);
  await page.getByRole("button", { name: "Bold Abundance" }).click();
  await page.getByRole("button", { name: "Next decision" }).click();
  await expectNoHorizontalScroll(page);
  await page.goto("/?view=free");
  await expectNoHorizontalScroll(page);
  const lines = await page
    .locator(".meter-top strong")
    .filter({ hasText: "$0 / yr" })
    .evaluate((element) => element.getClientRects().length);
  expect(lines).toBe(1);
  await page.getByRole("button", { name: "Menu" }).click();
  await page.getByRole("button", { name: "Myth-Busters" }).click();
  await expect(page.locator(".myth-card")).toHaveCount(6);
  await expectNoHorizontalScroll(page);
});

test("guided reload on step 2 leaves next disabled until a choice", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Start the 2035 Decisions" }).click();
  await page.getByRole("button", { name: "Bold Abundance" }).click();
  await page.getByRole("button", { name: "Next decision" }).click();
  await expect(page.getByRole("heading", { name: "Robot & AI Adoption" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Next decision" })).toBeDisabled();
  await page.reload();
  await expect(page.getByRole("button", { name: "Stagnate" })).toHaveAttribute("aria-pressed", "false");
  await expect(page.getByRole("button", { name: "Next decision" })).toBeDisabled();
  await page.getByRole("button", { name: "Balanced" }).click();
  await expect(page.getByRole("button", { name: "Next decision" })).toBeEnabled();
});

test("a copied share link restores Golden Abundance", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  await page.getByRole("button", { name: "Jump straight to Free Play" }).click();
  await page.getByRole("button", { name: "Golden Abundance 2035" }).click();
  await expect(page.getByRole("button", { name: "Golden Abundance 2035" })).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "Copy share link" }).click();
  await expect(page.getByText("Link copied")).toBeVisible();
  const shared = await page.evaluate(() => navigator.clipboard.readText());
  expect(shared).toContain("solar=85");
  expect(shared).toContain("floor=2000");
  await page.goto(shared);
  await expect(page.getByRole("button", { name: "Golden Abundance 2035" })).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator(".score-badge strong")).toHaveText("+80");
});

test("myth-buster source links stay readable on the white cards", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Myth-Busters" }).click();
  const link = page.getByRole("dialog", { name: "Myth-Busters" }).locator(".myth-card a").first();
  await expectHighContrastLink(link);
});

test("explore opens from the nav, filters trails, and walks every tab", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Explore" }).click();
  const explore = page.getByRole("dialog", { name: "Explore" });
  await expect(explore).toBeVisible();
  await expect(explore.getByRole("tab", { name: "What's Already Real" })).toHaveAttribute("aria-selected", "true");
  await expect(explore.getByText("Scaling").first()).toBeVisible();
  await expect(explore.getByText("Early Commercial").first()).toBeVisible();
  await expect(explore.getByText("Pilot").first()).toBeVisible();
  await expect(explore.getByText("Lab Demo → Pilot")).toBeVisible();
  await expectHighContrastLink(explore.locator(".explore-card a").first());

  await explore.getByRole("tab", { name: "Read & Watch" }).click();
  await expect(explore.getByRole("heading", { name: "Abundance: The Future Is Better Than You Think" })).toBeVisible();
  await expect(explore.getByText("Peter H. Diamandis & Steven Kotler · 2012")).toBeVisible();
  await expect(explore.getByText("Ezra Klein & Derek Thompson · 2025")).toBeVisible();

  await explore.getByRole("tab", { name: "Sci-Fi That Stretches the Brain" }).click();
  await expect(explore.getByRole("heading", { name: "The Player of Games" })).toBeVisible();

  await explore.getByRole("tab", { name: "The Dream Wall" }).click();
  await expect(explore.getByText("Speculation & Optimism", { exact: true })).toHaveCount(6);
  await expect(explore.getByText("$93,870")).toHaveCount(0);

  await explore.getByRole("tab", { name: "What's Already Real" }).click();
  await explore.getByRole("button", { name: "Hard Data" }).click();
  await expect(explore.getByRole("tab", { name: "What's Already Real (3)" })).toHaveAttribute("aria-selected", "true");
  await expect(explore.getByRole("heading", { name: "Waymo" })).toBeVisible();
  await expect(explore.getByRole("heading", { name: "Tesla FSD and Cybercab" })).toHaveCount(0);
  await explore.getByRole("button", { name: "Show all" }).click();
  await expect(explore.getByRole("heading", { name: "Tesla FSD and Cybercab" })).toBeVisible();
  await explore.getByRole("button", { name: "Close" }).click();
  await expect(explore).toBeHidden();
});

test("closing explore from the phone menu returns focus to the menu button", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 780 });
  await page.goto("/");
  await page.getByRole("button", { name: "Menu" }).click();
  await page.getByRole("button", { name: "Explore" }).click();
  const dialog = page.getByRole("dialog", { name: "Explore" });
  await expect(dialog).toBeVisible();
  await dialog.getByRole("button", { name: "Close" }).click();
  await expect(dialog).toBeHidden();
  await expect(page.locator(".menu-button")).toBeFocused();
});

async function expectHighContrastLink(link: ReturnType<Page["locator"]>) {
  await expect(link).toBeVisible();
  const contrast = await link.evaluate((element) => {
    const color = getComputedStyle(element).color;
    const match = color.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
    if (!match) return { color, ratio: 0 };
    const channel = (value: number) => {
      const unit = value / 255;
      return unit <= 0.03928 ? unit / 12.92 : ((unit + 0.055) / 1.055) ** 2.4;
    };
    const foreground = 0.2126 * channel(Number(match[1])) + 0.7152 * channel(Number(match[2])) + 0.0722 * channel(Number(match[3]));
    const white = 1;
    const lighter = Math.max(foreground, white);
    const darker = Math.min(foreground, white);
    return { color, ratio: (lighter + 0.05) / (darker + 0.05) };
  });
  expect(contrast.color).toBe("rgb(29, 78, 216)");
  expect(contrast.ratio).toBeGreaterThanOrEqual(4.5);
}

test("closing a phone dialog returns focus to the menu button", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 780 });
  await page.goto("/");
  await page.getByRole("button", { name: "Menu" }).click();
  await page.getByRole("button", { name: "Learn the Basics" }).click();
  const dialog = page.getByRole("dialog", { name: "Learn the Basics" });
  await expect(dialog).toBeVisible();
  await dialog.getByRole("button", { name: "Close" }).click();
  await expect(dialog).toBeHidden();
  await expect(page.locator(".menu-button")).toBeFocused();
});

async function expectNoHorizontalScroll(page: Page) {
  const overflow = await page.evaluate(() => {
    const root = document.documentElement;
    return root.scrollWidth - root.clientWidth;
  });
  expect(overflow).toBeLessThanOrEqual(1);
}
