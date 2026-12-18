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
  await expect(myths.getByText(/placeholder/i)).toBeVisible();
  await myths.getByRole("button", { name: "Close" }).click();

  await page.getByRole("button", { name: "Learn the Basics" }).click();
  const learn = page.getByRole("dialog", { name: "Learn the Basics" });
  await expect(learn).toBeVisible();
  await expect(learn.getByRole("heading", { name: "Real stuff vs. paper dollars" })).toBeVisible();
  await expect(learn.getByRole("heading", { name: "Glossary" })).toBeVisible();
});

test("phone width does not scroll sideways", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 780 });
  await page.goto("/");
  await expectNoHorizontalScroll(page);
  await page.getByRole("button", { name: "Start the 2035 Decisions" }).click();
  await expectNoHorizontalScroll(page);
  await page.getByRole("button", { name: "Bold Abundance" }).click();
  await page.getByRole("button", { name: "Next decision" }).click();
  await expectNoHorizontalScroll(page);
  await page.goto("/?view=free");
  await expectNoHorizontalScroll(page);
  await page.getByRole("button", { name: "Menu" }).click();
  await page.getByRole("button", { name: "Myth-Busters" }).click();
  await expect(page.locator(".myth-card")).toHaveCount(6);
  await expectNoHorizontalScroll(page);
});

async function expectNoHorizontalScroll(page: Page) {
  const overflow = await page.evaluate(() => {
    const root = document.documentElement;
    return root.scrollWidth - root.clientWidth;
  });
  expect(overflow).toBeLessThanOrEqual(1);
}
