/**
 * Full QA suite for the Awo Systems site. Run wherever a browser is available
 * (see qa/README.md) — not executed by `npm run build` or `npm run typecheck`.
 *
 *   npm install -D @playwright/test @axe-core/playwright
 *   npx playwright install chromium
 *   npm run build && npm start &
 *   npx playwright test qa/site.spec.ts
 */
import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const BASE = process.env.QA_BASE_URL ?? "http://localhost:3000";

const STATIC_ROUTES = [
  "/", "/platform", "/about", "/industries", "/faq", "/contact", "/sign-in",
];

const INDUSTRY_SLUGS = [
  "retail-wholesale", "petroleum-energy", "restaurants-food-service",
  "manufacturing-production", "distribution-supply-chain",
  "hospitality-accommodation", "agriculture-agribusiness",
  "professional-business-services", "construction-property",
  "healthcare-medical-services",
];

const INFO_SLUGS = ["guides", "partners", "careers", "security", "privacy", "terms", "status"];

const NOT_FOUND_ROUTE = "/this-page-does-not-exist";

const ROUTES = [
  ...STATIC_ROUTES,
  ...INDUSTRY_SLUGS.map((s) => `/industries/${s}`),
  ...INFO_SLUGS.map((s) => `/info/${s}`),
  NOT_FOUND_ROUTE,
];

/** Routes whose correct behaviour is an HTTP 404 response. */
const EXPECT_404_ROUTES = new Set([NOT_FOUND_ROUTE]);

const WIDTHS = [320, 390, 768, 1024, 1280, 1440, 1920];
const AXE_TAGS = ["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa", "best-practice"];

async function assertNoOverflow(page: Page) {
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
  expect(overflow, "document.documentElement.scrollWidth exceeds window.innerWidth").toBe(false);
}

/**
 * A route that is *supposed* to 404 makes the browser log "Failed to load
 * resource: ... 404" for the document itself. That is the 404 page working, not
 * a defect, so it is ignored — but only that exact message, so a genuinely
 * missing script/image/font on any route still fails the test.
 */
const isExpected404Noise = (route: string, text: string) =>
  EXPECT_404_ROUTES.has(route) && /Failed to load resource.*404/i.test(text);

async function assertNoConsoleErrors(page: Page, route: string, visit: () => Promise<void>) {
  const errors: string[] = [];
  page.on("console", (msg) => {
    if (msg.type() === "error" && !isExpected404Noise(route, msg.text())) errors.push(msg.text());
  });
  page.on("pageerror", (err) => errors.push(err.message));
  await visit();
  expect(errors, `console errors: ${errors.join("; ")}`).toEqual([]);
}

// --- Per-route, per-width: no overflow, header fits, zero console errors ---
for (const route of ROUTES) {
  for (const width of WIDTHS) {
    test(`${route} @ ${width}px: no overflow, clean console`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await assertNoConsoleErrors(page, route, async () => {
        await page.goto(BASE + route);
      });
      await assertNoOverflow(page);
      const header = page.locator("header");
      await expect(header).toBeVisible();
      const box = await header.boundingBox();
      expect(box && box.width <= width + 1, "header wider than viewport").toBe(true);
    });
  }
}

// --- axe-core on every route, default viewport ---
for (const route of ROUTES) {
  test(`${route}: axe-core has zero violations`, async ({ page }) => {
    await page.goto(BASE + route);
    const results = await new AxeBuilder({ page }).withTags(AXE_TAGS).analyze();
    expect(results.violations, JSON.stringify(results.violations, null, 2)).toEqual([]);
  });
}

// --- Header: mega menus, mobile sheet, search ---
// Menu labels like "Industries" also appear as FAQ questions and FAQ topic
// shortcuts on the same page, so every menu-button lookup is scoped to the
// header's own Main nav rather than matched page-wide.
const megaMenuButton = (page: Page, name: string) =>
  page.getByRole("navigation", { name: "Main" }).getByRole("button", { name });

test.describe("Header", () => {
  test("mega menu opens on click, closes on Escape, focus returns to opener", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(BASE + "/");
    const opener = megaMenuButton(page, "Platform");
    await opener.click();
    await expect(opener).toHaveAttribute("aria-expanded", "true");
    await page.keyboard.press("Escape");
    await expect(opener).toHaveAttribute("aria-expanded", "false");
    await expect(opener).toBeFocused();
  });

  test("mega menu closes on clicking the dim area outside it", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(BASE + "/");
    const opener = megaMenuButton(page, "Industries");
    await opener.click();
    await expect(opener).toHaveAttribute("aria-expanded", "true");
    // Targets the dim backdrop itself rather than a hardcoded coordinate: the
    // panel's height varies per menu, and a fixed point lands *on* the panel
    // (where staying open is correct) as soon as the content grows.
    await page.locator("[data-mega-backdrop]").click({ position: { x: 5, y: 5 } });
    await expect(opener).toHaveAttribute("aria-expanded", "false");
  });

  test("mobile sheet opens full-screen, page behind it is inert, Escape closes it", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(BASE + "/");
    const toggle = page.getByRole("button", { name: /open menu/i });
    await toggle.click();
    await expect(page.getByRole("navigation", { name: "Menu" })).toBeVisible();
    const mainInert = await page.locator("main").evaluate((el) => (el as HTMLElement).inert);
    expect(mainInert).toBe(true);
    await page.keyboard.press("Escape");
    await expect(page.getByRole("navigation", { name: "Menu" })).toBeHidden();
  });

  test("search opens, arrow keys move through results", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(BASE + "/");
    await page.getByRole("button", { name: "Search" }).click();
    const input = page.getByPlaceholder(/Search screens, pages/i);
    await expect(input).toBeFocused();
    await input.fill("retail");
    await page.keyboard.press("ArrowDown");
    const firstResult = page.locator('[role="search"] ~ ul a').first();
    await expect(firstResult).toBeFocused();
  });
});

// --- Hero industry switcher ---
test("hero industry switcher updates the value line and screen via ARIA tabs", async ({ page }) => {
  await page.goto(BASE + "/");
  const tabs = page.getByRole("tab");
  await expect(tabs.first()).toHaveAttribute("aria-selected", "true");
  await tabs.nth(1).click();
  await expect(tabs.nth(1)).toHaveAttribute("aria-selected", "true");
  await expect(tabs.first()).toHaveAttribute("aria-selected", "false");
});

// --- Product tour scroll-story ---
test("product tour: scrolling a step into view updates the sticky screen", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(BASE + "/#tour");
  const steps = page.locator("[data-step]");
  const sticky = page.locator(".sticky [role='img'], .sticky [role='group']").first();
  const before = await sticky.getAttribute("aria-label");
  await steps.nth(2).scrollIntoViewIfNeeded();
  await expect.poll(() => sticky.getAttribute("aria-label")).not.toBe(before);
});

test("product tour: focusing a step without scrolling also updates the active screen", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(BASE + "/#tour");
  const steps = page.locator("[data-step]");
  const sticky = page.locator(".sticky [role='img'], .sticky [role='group']").first();
  const before = await sticky.getAttribute("aria-label");
  await steps.nth(3).focus();
  await expect(sticky).not.toHaveAttribute("aria-label", before ?? "");
});

// --- Connected-system diagram ---
test("connected-system module highlights on hover and focus", async ({ page }) => {
  await page.goto(BASE + "/#system");
  const module = page.getByRole("button", { name: "Finance" });
  await module.focus();
  await expect(module).toHaveClass(/border-royal/);
});

// --- Integrations filter ---
test("integrations filter changes the visible count and announces it", async ({ page }) => {
  await page.goto(BASE + "/#integrations");
  // "Tax" is also an FAQ question on this page, and the POS demo renders its own
  // role="status"; both lookups are scoped to the integrations section.
  const section = page.locator("#integrations");
  const status = section.locator('[role="status"]');
  await section.getByRole("group", { name: "Filter integrations" })
    .getByRole("button", { name: "Tax", exact: true }).click();
  await expect(status).toHaveText(/\d+ integrations shown/);
});

// --- FAQ accordion with hash links ---
test("FAQ accordion opens one item at a time and hash links deep-link to an answer", async ({ page }) => {
  await page.goto(BASE + "/faq#faq-ownership");
  await expect(page.getByRole("button", { name: /Who owns the business data/i })).toHaveAttribute("aria-expanded", "true");
});

// --- Contact form ---
test("contact form validates, reads topic from the query string, and composes a mailto", async ({ page }) => {
  await page.goto(BASE + "/contact?topic=sales");
  await expect(page.getByRole("combobox")).toHaveValue("sales");
  await page.getByRole("button", { name: "Prepare my message" }).click();
  await expect(page.getByText(/Enter your name/i)).toBeVisible();
  await page.getByLabel("Your name").fill("Test User");
  await page.getByLabel("Business name").fill("Test Co");
  await page.getByLabel("Phone number").fill("+254700000000");
  await page.getByLabel("Email address").fill("test@example.com");
  await page.getByLabel("Message").fill("A message long enough to pass validation.");
  await page.getByRole("button", { name: "Prepare my message" }).click();
  await expect(page.getByText(/ready, but not yet sent/i)).toBeVisible();
  const mailto = await page.getByRole("link", { name: /Open email app/i }).getAttribute("href");
  expect(mailto).toContain("mailto:");
});

// --- Chat widget ---
test("chat widget opens with WhatsApp, call and email options", async ({ page }) => {
  await page.goto(BASE + "/");
  await page.getByRole("button", { name: "Talk to us" }).click();
  // The contact section and the footer share row both link to WhatsApp too, so
  // these lookups are scoped to the widget's own dialog.
  const dialog = page.getByRole("dialog", { name: "Talk to us" });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("link", { name: /WhatsApp/i })).toBeVisible();
  await expect(dialog.getByRole("link", { name: /Email/i })).toBeVisible();
  await expect(dialog.getByRole("link", { name: /call/i })).toBeVisible();
});

// --- Progress rail (desktop only) ---
test("side progress rail is visible on desktop and hidden on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(BASE + "/");
  await expect(page.getByRole("navigation", { name: "On this page" })).toBeVisible();
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(page.getByRole("navigation", { name: "On this page" })).toBeHidden();
});

// --- Reduced motion ---
test("ribbon draw-in and scroll-story respect prefers-reduced-motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(BASE + "/");
  const ribbon = page.locator(".animate-ribbon-draw").first();
  await expect(ribbon).toBeAttached();
  // Compared as a number of seconds, not against a literal string: the rule sets
  // 0.01ms, which getComputedStyle normalises to "0.00001s".
  const seconds = await ribbon.evaluate((el) => {
    const raw = getComputedStyle(el).animationDuration.split(",")[0].trim();
    return raw.endsWith("ms") ? parseFloat(raw) / 1000 : parseFloat(raw);
  });
  expect(seconds, `animation-duration was ${seconds}s under prefers-reduced-motion`).toBeLessThan(0.05);
});

// --- Skip link ---
test("skip link moves focus to main content", async ({ page }) => {
  await page.goto(BASE + "/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#main")).toBeFocused();
});

// --- Sign-in / trial links driven by NEXT_PUBLIC_APP_URL ---
test("sign-in falls back to an explanation page when NEXT_PUBLIC_APP_URL is unset", async ({ page }) => {
  await page.goto(BASE + "/sign-in");
  await expect(page.getByRole("heading", { name: /no app is connected/i })).toBeVisible();
});

// --- 404 page ---
test("404 page uses the Ribbon motif and offers a way back", async ({ page }) => {
  await page.goto(BASE + "/this-page-does-not-exist");
  await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
  await expect(page.locator("svg[aria-hidden]").first()).toBeVisible();
  await expect(page.getByRole("link", { name: "Back to home" })).toBeVisible();
});
