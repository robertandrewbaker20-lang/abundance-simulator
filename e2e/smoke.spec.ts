import { expect, test, type Page } from "@playwright/test";

const ROUTES = ["/", "/dream-wall", "/whats-new", "/myth-busters", "/explore", "/how-it-works", "/corrections", "/compare", "/learn", "/references", "/about"] as const;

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

function watchConsole(page: Page): string[] {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  return errors;
}

test("guided flow reaches free play and the city starts in 2026", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Abundance Simulator" })).toBeVisible();
  await expect(page.locator("video")).toHaveCount(0);
  await page.getByRole("button", { name: "Start the seven decisions" }).click();
  await expect(page.getByRole("heading", { name: "Wind, solar & batteries" })).toBeVisible();
  await expect(page.locator(".cityscape")).toHaveAttribute("data-scene", "present");
  const start = await morphOf(page);
  expect(start).toBeCloseTo(0.5, 2);

  await page.getByRole("button", { name: "Bold Abundance" }).click();
  await expect.poll(() => morphOf(page)).not.toBeCloseTo(start, 2);

  for (let step = 0; step < 6; step += 1) {
    await page.getByRole("button", { name: "Next decision" }).click();
    await page.getByRole("button", { name: "Bold Abundance" }).click();
  }
  await page.getByRole("button", { name: "See your 2036" }).click();
  await expect(page.getByRole("heading", { name: /Abundance Score/ })).toBeVisible();
  await expect(page.getByText("Two biggest drivers")).toBeVisible();
  await expect(page.locator(".ending-city .cityscape")).toBeVisible();
  await expect(page.getByRole("link", { name: "Compare two futures" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Open the Dream Wall" })).toBeVisible();
  await page.getByRole("button", { name: "Open Free Play" }).click();
  await expect(page.getByRole("heading", { name: "Move any lever" })).toBeVisible();
  await expect(page.getByRole("slider", { name: /Health: AI Diagnostics/ })).toBeVisible();
});

test("skip to free play and morph with a slider and both presets", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Jump straight to Free Play" }).click();
  await expect(page.getByRole("heading", { name: "Move any lever" })).toBeVisible();
  await expect(page.getByRole("radio", { name: /^Mix/ })).toBeChecked();
  await expect(page.locator(".badge-bar")).toContainText("Illustration Model — Not a Forecast");
  await expect(page.locator(".meter-top strong").filter({ hasText: "$42,321/yr" })).toBeVisible();
  await expect(page.getByText("0.0% vs. today")).toBeVisible();
  await expect(page.getByText("40 hr/wk (full-time norm)").first()).toBeVisible();
  const before = await morphOf(page);
  await setRange(page, /Wind, solar & batteries/, "85");
  await expect.poll(() => morphOf(page)).not.toBeCloseTo(before, 2);

  const costBefore = await page.getByRole("meter", { name: "Cost of Basics" }).getAttribute("aria-valuenow");
  const scoreBefore = await page.locator(".score-badge strong").innerText();
  await setRange(page, /Health: AI Diagnostics/, "90");
  await expect.poll(async () => page.getByRole("meter", { name: "Cost of Basics" }).getAttribute("aria-valuenow")).not.toBe(costBefore);
  await expect.poll(async () => page.locator(".score-badge strong").innerText()).not.toBe(scoreBefore);

  await page.getByRole("button", { name: "Golden Abundance 2036" }).click();
  await expect(page.locator(".cityscape")).toHaveAttribute("data-scene", "abundance");
  await expect.poll(() => morphOf(page)).toBeGreaterThan(0.8);

  await page.getByRole("button", { name: "High-Tech Dystopia" }).click();
  await expect(page.locator(".cityscape")).toHaveAttribute("data-scene", "dystopia");
  await expect.poll(() => morphOf(page)).toBeLessThan(0.05);
});

test("myth-busters and learn are dedicated pages", async ({ page }) => {
  await page.goto("/myth-busters");
  await expect(page.getByRole("heading", { name: "Claims, Checked" })).toBeVisible();
  await expect(page.locator(".page-hero img")).toBeVisible();
  await expect(page.locator(".myth-card")).toHaveCount(10);
  await expect(page.locator(".myth-card").first()).toContainText("17.5 billion gallons");
  await expect(page.locator(".myth-card").first()).toContainText("0.36 L/kWh");
  await expect(page.locator(".myth-card").filter({ hasText: "Space and orbital" })).toContainText(
    "Kepler Communications launched 10 optical-relay satellites",
  );
  await expect(page.locator(".myth-card").filter({ hasText: "patient bills" })).toContainText("$28,303");
  await expect(page.locator(".myth-card").filter({ hasText: "Medical AI scales" })).toContainText("1,614");
  await expect(page.getByRole("link", { name: "Lawrence Berkeley National Laboratory, Dec 2024" })).toHaveAttribute(
    "href",
    "https://eta-publications.lbl.gov/sites/default/files/2024-12/us_data_center_energy_usage_report_lbnl-2001637.pdf",
  );

  await page.goto("/learn");
  await expect(page.getByRole("heading", { name: "Learn the Basics" })).toBeVisible();
  await expect(page.locator(".page-hero img")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Real stuff vs. paper dollars" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Glossary" })).toBeVisible();
  await expect(page.getByText("$42,321").first()).toBeVisible();
});

test("guided reload keeps the choice pressed and the next step enabled", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Start the seven decisions" }).click();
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
  await page.getByRole("button", { name: "Start the seven decisions" }).click();
  await expect(page.getByRole("heading", { name: "Wind, solar & batteries" })).toBeFocused();
  await page.getByRole("button", { name: "Bold Abundance" }).click();
  await page.getByRole("button", { name: "Next decision" }).click();
  await expect(page.getByRole("heading", { name: "Housing & Grid Buildout" })).toBeFocused();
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
  await page.getByRole("button", { name: "Start the seven decisions" }).click();
  await expectNoHorizontalScroll(page);
  const strip = await page.locator(".cityscape").boundingBox();
  expect(strip).not.toBeNull();
  expect(strip!.height).toBeGreaterThanOrEqual(176);
  expect(strip!.height).toBeLessThanOrEqual(210);
  await expect(page.getByRole("navigation", { name: "Pages" }).getByRole("link", { name: "How It Works" })).toBeVisible();
  await page.getByRole("button", { name: "Bold Abundance" }).click();
  await page.getByRole("button", { name: "Next decision" }).click();
  await expectNoHorizontalScroll(page);
  await page.goto("/?view=free");
  await expectNoHorizontalScroll(page);
  await expect(page.locator(".meter-top strong").filter({ hasText: "$42,321/yr" })).toBeVisible();
  const lines = await page
    .locator(".meter-top strong")
    .filter({ hasText: "$0 / yr" })
    .evaluate((element) => element.getClientRects().length);
  expect(lines).toBe(1);
  await page.getByRole("link", { name: "Claims" }).click();
  await expect(page.locator(".myth-card")).toHaveCount(10);
  await expectNoHorizontalScroll(page);
});

test("guided reload on step 2 leaves next disabled until a choice", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Start the seven decisions" }).click();
  await page.getByRole("button", { name: "Bold Abundance" }).click();
  await page.getByRole("button", { name: "Next decision" }).click();
  await expect(page.getByRole("heading", { name: "Housing & Grid Buildout" })).toBeVisible();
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
  await page.getByRole("button", { name: "Golden Abundance 2036" }).click();
  await expect(page.getByRole("button", { name: "Golden Abundance 2036" })).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "Copy share link" }).click();
  await expect(page.getByText("Link copied")).toBeVisible();
  const shared = await page.evaluate(() => navigator.clipboard.readText());
  expect(shared).toContain("solar=85");
  expect(shared).toContain("health=90");
  expect(shared).toContain("floor=2000");
  await page.goto(shared);
  await expect(page.getByRole("button", { name: "Golden Abundance 2036" })).toHaveAttribute("aria-pressed", "true");
  await expect.poll(async () => page.locator(".score-badge strong").innerText()).toBe("+87");
});

test("myth-buster source links stay readable on the claims cards", async ({ page }) => {
  await page.goto("/myth-busters");
  const link = page.locator(".myth-card a").first();
  await expectHighContrastLink(link);
  await expect(page.locator(".myth-card h2").first()).toBeVisible();
  const title = await contrastOf(page.locator(".myth-card h2").first());
  expect(title.ratio).toBeGreaterThanOrEqual(4.5);
});

test("explore is a dedicated page with trails, tabs, and health links", async ({ page }) => {
  await page.goto("/explore");
  await expect(page.getByRole("heading", { name: "Explore", exact: true })).toBeVisible();
  await expect(page.locator(".page-hero img")).toBeVisible();
  await expect(page.getByRole("tab", { name: "What's Already Real" })).toHaveAttribute("aria-selected", "true");
  await expect(page.getByText("Scaling").first()).toBeVisible();
  await expect(page.getByText("Early Commercial").first()).toBeVisible();
  await expect(page.getByText("Pilot").first()).toBeVisible();
  await expect(page.getByText("Lab Demo → Pilot")).toBeVisible();
  await expect(page.getByRole("link", { name: "FDA device list" })).toHaveAttribute(
    "href",
    "https://www.fda.gov/medical-devices/super-intelligence-enabled-medical-devices/list-super-intelligence-enabled-medical-devices",
  );
  await expectHighContrastLink(page.locator(".explore-card a").first());

  await page.getByRole("tab", { name: "Read & Watch" }).click();
  await expect(page.getByRole("heading", { name: "Abundance: The Future Is Better Than You Think" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Machines of Loving Grace" })).toBeVisible();
  await expect(page.getByText("Peter H. Diamandis & Steven Kotler · 2012")).toBeVisible();
  await expect(page.getByText("Ezra Klein & Derek Thompson · 2025")).toBeVisible();

  await page.getByRole("tab", { name: "Sci-Fi That Stretches the Brain" }).click();
  await expect(page.getByRole("heading", { name: "The Player of Games" })).toBeVisible();
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/explore");
  const sciFi = page.getByRole("tab", { name: "Sci-Fi That Stretches the Brain" });
  await expect(sciFi).toBeVisible();
  const sciFiBox = await sciFi.boundingBox();
  expect(sciFiBox).not.toBeNull();
  expect(sciFiBox!.x + sciFiBox!.width).toBeLessThanOrEqual(390);
  await page.setViewportSize({ width: 1280, height: 720 });

  await page.getByRole("link", { name: "Open the Dream Wall" }).click();
  await expect(page.getByRole("heading", { name: "Dream Wall" })).toBeVisible();
  await expect(page.getByText("Speculation & Optimism", { exact: true })).toHaveCount(17);
  await expect(page.getByText("$93,870")).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Machines of Loving Grace" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "What if your eighth grader took a class trip to space?" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Hard Data" })).toHaveCount(0);
  await expect(page.getByRole("button", { name: "At home" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Farther out" })).toBeVisible();

  await page.goto("/explore");
  await page.getByRole("tab", { name: "What's Already Real" }).click();
  await page.getByRole("button", { name: "Hard Data" }).click();
  await expect(page.getByRole("tab", { name: "What's Already Real (6)" })).toHaveAttribute("aria-selected", "true");
  await expect(page.getByRole("heading", { name: "Waymo" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Tesla FSD and Cybercab" })).toHaveCount(0);
  await page.getByRole("button", { name: "Show all" }).click();
  await expect(page.getByRole("heading", { name: "Tesla FSD and Cybercab" })).toBeVisible();
});

test("references lists the grouped sources", async ({ page }) => {
  await page.goto("/references");
  await expect(page.getByRole("heading", { name: "References" })).toBeVisible();
  await expect(page.locator(".page-hero img")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Household Budget & Macro" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Health & Medical AI" })).toBeVisible();
  await expect(page.getByRole("link", { name: "BLS 2025 Consumer Expenditure Survey" })).toHaveAttribute(
    "href",
    "https://www.bls.gov/news.release/pdf/cesan.pdf",
  );
  await expect(page.getByText("34.4")).toBeVisible();
  await expect(page.getByText("$87,460")).toBeVisible();
});

for (const width of [1280, 360]) {
  test(`all five routes load cleanly at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: width === 360 ? 780 : 800 });
    const errors = watchConsole(page);
    for (const route of ROUTES) {
      await page.goto(route);
      await expect(page.getByRole("navigation", { name: "Pages" })).toBeVisible();
      await expect(page.getByRole("navigation", { name: "Pages" }).getByRole("link", { name: "How It Works" })).toBeVisible();
      await expect(page.locator(".disclosure-short, .disclosure-full").locator("visible=true")).toContainText(
        "Illustration Model — Not a Forecast",
      );
      if (route !== "/") await expect(page.locator(".page-hero img")).toBeVisible();
      await expectNoHorizontalScroll(page);
    }
    expect(errors).toEqual([]);
  });
}

test("score breakdown, restart, reset, and What's New", async ({ page }) => {
  await page.goto("/?view=free");
  await page.getByText("Why this score").click();
  await expect(page.getByText("Wind, solar, and batteries")).toBeVisible();
  await expect(page.getByText("The funding gap does not lower this score.")).toBeVisible();
  await page.getByRole("button", { name: "Golden Abundance 2036" }).click();
  await page.getByRole("button", { name: "Reset to today" }).click();
  await expect(page.getByRole("slider", { name: /Wind, solar & batteries/ })).toHaveValue("20");
  await page.getByRole("button", { name: "Restart guided path" }).click();
  await expect(page.getByRole("heading", { name: "Wind, solar & batteries" })).toBeVisible();

  await page.goto("/whats-new");
  await expect(page.getByRole("heading", { name: "What's New" })).toBeVisible();
  await expect(page.getByText("Posts are coming.")).toBeVisible();
  await expect(page.getByText("Harbor note fixture")).toHaveCount(0);
});

test("the ending card leads to the Dream Wall", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Start the seven decisions" }).click();
  for (let step = 0; step < 7; step += 1) {
    await page.getByRole("button", { name: "Bold Abundance" }).click();
    if (step < 6) await page.getByRole("button", { name: "Next decision" }).click();
  }
  await page.getByRole("button", { name: "See your 2036" }).click();
  const dreamButton = page.getByRole("link", { name: "Open the Dream Wall" });
  await expect(dreamButton).toBeVisible();
  const box = await dreamButton.boundingBox();
  expect(box).not.toBeNull();
  expect(box!.y + box!.height).toBeLessThanOrEqual(844);
  await dreamButton.click();
  await expect(page).toHaveURL(/\/dream-wall\/?$/);
  await expect(page.getByRole("heading", { name: "Dream Wall" })).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Pages" }).getByRole("link", { name: "Dream Wall" })).toHaveAttribute(
    "aria-current",
    "page",
  );
});

test("old Explore Dream Wall links still reach the Dream Wall", async ({ page }) => {
  await page.goto("/explore#dream-wall");
  await expect(page).toHaveURL(/\/dream-wall\/?$/);
  await expect(page.getByRole("heading", { name: "Dream Wall" })).toBeVisible();
  await page.goto("/explore?tab=dream");
  await expect(page).toHaveURL(/\/dream-wall\/?$/);
});

test("phone nav stays on one row and the city stays visible while scrolling", async ({ page }) => {
  for (const width of [390, 360]) {
    await page.setViewportSize({ width, height: 780 });
    await page.goto("/");
    await page.getByRole("button", { name: "Start the seven decisions" }).click();
    const navTops = await page.locator(".site-nav a").evaluateAll((links) =>
      links.map((link) => Math.round(link.getBoundingClientRect().top)),
    );
    expect(Math.max(...navTops) - Math.min(...navTops)).toBeLessThanOrEqual(2);
    await expect(page.getByRole("navigation", { name: "Pages" }).getByRole("link", { name: "Simulator", exact: true })).toBeVisible();
    await expect(page.getByRole("navigation", { name: "Pages" }).getByRole("link", { name: "What's New" })).toBeVisible();
    await expect(page.getByRole("navigation", { name: "Pages" }).getByRole("link", { name: "How It Works" })).toBeVisible();
    await expect(page.getByText("Swipe sideways for more pages")).toBeVisible();
    const currentTab = page.locator(".site-nav a[aria-current='page']");
    const navBox = await page.locator(".site-nav").boundingBox();
    const tabBox = await currentTab.boundingBox();
    expect(navBox).not.toBeNull();
    expect(tabBox).not.toBeNull();
    expect(tabBox!.x).toBeGreaterThanOrEqual(navBox!.x - 1);
    expect(tabBox!.x + tabBox!.width).toBeLessThanOrEqual(navBox!.x + navBox!.width + 1);
    await expect(page.locator(".site-nav a").filter({ hasText: /^Sim$/ })).toHaveCount(0);
    const brand = await page.locator(".brand").boundingBox();
    expect(brand).not.toBeNull();
    expect(brand!.height).toBeLessThan(32);
    await page.getByRole("button", { name: "Next decision" }).scrollIntoViewIfNeeded();
    const city = await page.locator(".cityscape").boundingBox();
    const nav = await page.locator(".topbar").boundingBox();
    expect(city).not.toBeNull();
    expect(nav).not.toBeNull();
    expect(city!.y).toBeGreaterThanOrEqual(nav!.y + nav!.height - 1);
    expect(city!.y + city!.height).toBeLessThanOrEqual(780);
    expect(city!.height).toBeGreaterThan(120);
  }
});

test("the page exposes exactly one absolute og:image", async ({ page }) => {
  await page.goto("/");
  const images = await page.locator('meta[property="og:image"]').evaluateAll((nodes) =>
    nodes.map((node) => node.getAttribute("content") ?? ""),
  );
  expect(images).toEqual(["https://abundance-simulator.vercel.app/og-abundance.jpg"]);
});

test("free play slider changes do not add history entries", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Jump straight to Free Play" }).click();
  await expect(page.getByRole("heading", { name: "Move any lever" })).toBeVisible();
  const before = await page.evaluate(() => window.history.length);
  await setRange(page, /Wind, solar & batteries/, "40");
  await setRange(page, /Health: AI Diagnostics/, "40");
  const after = await page.evaluate(() => window.history.length);
  expect(after).toBe(before);
});

test("compare can include the current future and shows a city on each side", async ({ page }) => {
  await page.goto("/?view=free&solar=77");
  await expect(page.getByRole("heading", { name: "Move any lever" })).toBeVisible();
  await page.getByRole("link", { name: "Compare two futures" }).click();
  await expect(page.getByRole("heading", { name: "Compare two futures" })).toBeVisible();
  await expect(page.locator(".compare-city .cityscape")).toHaveCount(2);
  await expect(page.getByRole("combobox", { name: "First future" })).toHaveValue("current");
  await expect(page.getByRole("combobox", { name: "First future" })).toContainText("Your current future");
  await expect(page.getByText("−100").first()).toBeVisible();
  await expect(page.getByText("+100").first()).toBeVisible();
  await page.getByRole("combobox", { name: "First future" }).selectOption({ label: "Present Day 2026" });
  await expect(page.locator(".compare-meter").first()).toHaveAttribute("aria-valuenow", "0");
  const zeroFill = await page.locator(".compare-meter-fill").first().evaluate((fill) => fill.getBoundingClientRect().width);
  expect(zeroFill).toBeLessThan(2);
});

test("challenge dialog opens, fills the page, and submits", async ({ page }) => {
  await page.route("**/api/challenges", async (route) => {
    const payload = route.request().postDataJSON() as { page?: string; argument?: string; website?: string };
    expect(payload.page).toBe("/myth-busters");
    expect(payload.argument?.length).toBeGreaterThan(12);
    expect(payload.website ?? "").toBe("");
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ ok: true }),
    });
  });
  await page.goto("/myth-busters");
  await page.getByRole("button", { name: "Challenge this" }).first().click();
  const dialog = page.getByRole("dialog", { name: "Challenge this" });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByLabel("Page")).toHaveValue("/myth-busters");
  await dialog.getByLabel("What's wrong").fill("This card should cite a newer public source for the water figure.");
  await dialog.getByLabel(/Evidence link/).fill("https://example.com/water-source");
  await page.waitForTimeout(3200);
  await dialog.getByRole("button", { name: "Send" }).click();
  await expect(dialog.getByRole("status")).toContainText("Thanks. This was received");
});

test("a claim card can open Challenge this with that claim", async ({ page }) => {
  await page.goto("/myth-busters");
  await page.locator(".myth-card").first().getByRole("button", { name: "Challenge this" }).click();
  const dialog = page.getByRole("dialog", { name: "Challenge this" });
  await expect(dialog.getByRole("textbox", { name: "Claim" })).toHaveValue("Data centers ruin the grid and drain water.");
});

test("corrections log lists the launch entry and not raw submissions", async ({ page }) => {
  await page.goto("/corrections");
  await expect(page.getByRole("heading", { name: "Corrections" })).toBeVisible();
  await expect(page.getByRole("heading", { name: /Visitors can challenge a claim/ })).toBeVisible();
  await expect(page.getByText("Raw submissions are not published here.")).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Pages" }).getByRole("link", { name: "Corrections" })).toHaveAttribute(
    "aria-current",
    "page",
  );
});

test("an unknown address shows the site 404 page", async ({ page }) => {
  const response = await page.goto("/this-page-does-not-exist");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Back to the simulator" })).toBeVisible();
  await expect(page.locator(".disclosure-short, .disclosure-full").locator("visible=true")).toContainText(
    "Illustration Model — Not a Forecast",
  );
});

test("leaving the simulator and coming back restores the levers", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Jump straight to Free Play" }).click();
  await setRange(page, /Wind, solar & batteries/, "77");
  await setRange(page, /Health: AI Diagnostics/, "64");
  await expect(page.getByRole("slider", { name: /Wind, solar & batteries/ })).toHaveValue("77");
  await page.getByRole("link", { name: "Claims" }).click();
  await expect(page.getByRole("heading", { name: "Claims, Checked" })).toBeVisible();
  await page.getByRole("link", { name: "How It Works" }).click();
  await expect(page.getByRole("heading", { name: "How It Works" })).toBeVisible();
  await page.getByRole("link", { name: "Simulator", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Abundance Simulator" })).toBeVisible();
  await page.getByRole("button", { name: "Continue where you left off" }).click();
  await expect(page.getByRole("heading", { name: "Move any lever" })).toBeVisible();
  await expect(page.getByRole("slider", { name: /Wind, solar & batteries/ })).toHaveValue("77");
  await expect(page.getByRole("slider", { name: /Health: AI Diagnostics/ })).toHaveValue("64");
});

async function contrastOf(target: ReturnType<Page["locator"]>) {
  return target.evaluate((element) => {
    const parse = (value: string) => {
      const match = value.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([0-9.]+))?/);
      if (!match) return null;
      return { r: Number(match[1]), g: Number(match[2]), b: Number(match[3]), a: match[4] === undefined ? 1 : Number(match[4]) };
    };
    const channel = (value: number) => {
      const unit = value / 255;
      return unit <= 0.03928 ? unit / 12.92 : ((unit + 0.055) / 1.055) ** 2.4;
    };
    const luminance = (color: { r: number; g: number; b: number }) =>
      0.2126 * channel(color.r) + 0.7152 * channel(color.g) + 0.0722 * channel(color.b);
    const blend = (front: { r: number; g: number; b: number; a: number }, back: { r: number; g: number; b: number }) => ({
      r: front.r * front.a + back.r * (1 - front.a),
      g: front.g * front.a + back.g * (1 - front.a),
      b: front.b * front.a + back.b * (1 - front.a),
    });
    let background = { r: 11, g: 17, b: 22 };
    const layers: { r: number; g: number; b: number; a: number }[] = [];
    let node: HTMLElement | null = element;
    while (node) {
      const parsed = parse(getComputedStyle(node).backgroundColor);
      if (parsed && parsed.a > 0) layers.push(parsed);
      node = node.parentElement;
    }
    for (let index = layers.length - 1; index >= 0; index -= 1) background = blend(layers[index]!, background);
    const foreground = parse(getComputedStyle(element).color);
    if (!foreground) return { ratio: 0 };
    const painted = blend(foreground, background);
    const lighter = Math.max(luminance(painted), luminance(background));
    const darker = Math.min(luminance(painted), luminance(background));
    return { ratio: (lighter + 0.05) / (darker + 0.05) };
  });
}

async function expectHighContrastLink(link: ReturnType<Page["locator"]>) {
  await expect(link).toBeVisible();
  const contrast = await contrastOf(link);
  expect(contrast.ratio).toBeGreaterThanOrEqual(4.5);
}

const CONTRAST_PAGES = ["/dream-wall", "/myth-busters", "/explore", "/how-it-works", "/whats-new", "/compare", "/corrections"] as const;

for (const width of [1280, 390]) {
  test(`redesigned pages keep readable text at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: width === 390 ? 780 : 800 });
    for (const route of CONTRAST_PAGES) {
      await page.goto(route);
      const samples = page.locator(
        ".myth-card h2, .myth-card p, .dream-card h2, .dream-card p, .learn-module h2, .learn-module p, .explore-card h3, .explore-card p, .trails button, .site-nav a, .verdict, .compare-score strong, .page-hero h1, .page-hero p",
      );
      const count = await samples.count();
      expect(count).toBeGreaterThan(3);
      for (let index = 0; index < Math.min(count, 18); index += 1) {
        const sample = samples.nth(index);
        if (!(await sample.isVisible())) continue;
        const contrast = await contrastOf(sample);
        expect(contrast.ratio, `${route} sample ${index}`).toBeGreaterThanOrEqual(4.5);
      }
    }
  });
}

async function expectNoHorizontalScroll(page: Page) {
  const overflow = await page.evaluate(() => {
    const root = document.documentElement;
    return root.scrollWidth - root.clientWidth;
  });
  expect(overflow).toBeLessThanOrEqual(1);
}
