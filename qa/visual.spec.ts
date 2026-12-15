/**
 * Capture-only spec: it saves screenshots and asserts nothing about how they
 * look. Its whole job is to give a reviewer something to look at, because the
 * machine this site is developed on (Termux/Android) cannot run a browser at
 * all — Playwright refuses with "Unsupported platform: android" — so CI is the
 * only place the pages are ever rendered.
 *
 * Output goes to qa-screenshots/, which .github/workflows/ci.yml uploads as an
 * artifact. Runs as its own Playwright project ("visual"), once rather than
 * once per theme project, and controls light/dark itself.
 *
 *   npx playwright test --project=visual
 */
import { test, type Page } from "@playwright/test";
import { mkdirSync } from "node:fs";

const BASE = process.env.QA_BASE_URL ?? "http://localhost:3000";
const OUT = "qa-screenshots";

const MODULE_SLUGS = [
  "erp-core", "finance", "inventory", "business-intelligence", "multi-branch",
  "data-ownership", "point-of-sale", "restaurant-kitchen", "forecourt-management", "connections",
];

/** Home and every module page, the pages the review is about. */
const PAGES = [
  { name: "home", path: "/" },
  ...MODULE_SLUGS.map((s) => ({ name: `module-${s}`, path: `/platform/${s}` })),
];

const WIDTHS = [390, 768, 1024, 1280, 1366, 1440];
const THEMES = ["light", "dark"] as const;

/** Full-page screenshots need the lazy content below the fold to have loaded. */
async function settle(page: Page) {
  await page.evaluate(async () => {
    await new Promise<void>((done) => {
      let last = -1;
      const step = () => {
        const h = document.documentElement.scrollHeight;
        if (h === last) return done();
        last = h;
        window.scrollTo(0, h);
        setTimeout(step, 120);
      };
      step();
    });
    window.scrollTo(0, 0);
  });
  // Let any swapped-in image decode before the shot
  await page.waitForLoadState("networkidle").catch(() => {});
}

test.describe.configure({ mode: "parallel" });

for (const theme of THEMES) {
  for (const width of WIDTHS) {
    test(`capture ${theme} @ ${width}px`, async ({ browser }) => {
      test.setTimeout(240_000);
      const context = await browser.newContext({
        viewport: { width, height: width < 768 ? 844 : 900 },
        colorScheme: theme,
        // Shots must be of settled layout, not mid-animation
        reducedMotion: "reduce",
        deviceScaleFactor: 1,
      });
      const page = await context.newPage();
      mkdirSync(OUT, { recursive: true });
      for (const { name, path } of PAGES) {
        await page.goto(BASE + path, { waitUntil: "domcontentloaded" });
        await settle(page);
        await page.screenshot({ path: `${OUT}/${name}-${theme}-${width}.png`, fullPage: true });
      }
      await context.close();
    });
  }
}

/*
 * The home page section by section at 1280 (the gutter bug's width) and 390
 * (gutters, screen legibility, page length). One file per section is far
 * easier to review than hunting through a 25,000px full-page shot.
 */
for (const theme of THEMES) {
  for (const width of [1280, 390]) {
    test(`capture home sections ${theme} @ ${width}px`, async ({ browser }) => {
      test.setTimeout(240_000);
      const context = await browser.newContext({
        viewport: { width, height: width < 768 ? 844 : 900 },
        colorScheme: theme,
        reducedMotion: "reduce",
        deviceScaleFactor: 1,
      });
      const page = await context.newPage();
      mkdirSync(OUT, { recursive: true });
      await page.goto(BASE + "/", { waitUntil: "domcontentloaded" });
      await settle(page);

      const sections = page.locator("main section[id], main > section");
      const count = await sections.count();
      for (let i = 0; i < count; i++) {
        const section = sections.nth(i);
        const id = (await section.getAttribute("id")) ?? `section-${i}`;
        await section.scrollIntoViewIfNeeded().catch(() => {});
        await section
          .screenshot({ path: `${OUT}/section-${String(i).padStart(2, "0")}-${id}-${theme}-${width}.png` })
          .catch(() => {});
      }

      // The header on its own, where the gutter bug was most visible
      await page.locator("header").screenshot({ path: `${OUT}/header-${theme}-${width}.png` });
      await context.close();
    });
  }
}
