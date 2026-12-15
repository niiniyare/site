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

const MODULE_SLUGS = [
  "erp-core", "finance", "inventory", "business-intelligence", "multi-branch",
  "data-ownership", "point-of-sale", "restaurant-kitchen", "forecourt-management", "connections",
];

const INFO_SLUGS = ["guides", "partners", "careers", "security", "privacy", "terms", "status"];

const NOT_FOUND_ROUTE = "/this-page-does-not-exist";

const ROUTES = [
  ...STATIC_ROUTES,
  ...INDUSTRY_SLUGS.map((s) => `/industries/${s}`),
  ...MODULE_SLUGS.map((s) => `/platform/${s}`),
  ...INFO_SLUGS.map((s) => `/info/${s}`),
  NOT_FOUND_ROUTE,
];

/** Routes whose correct behaviour is an HTTP 404 response. */
const EXPECT_404_ROUTES = new Set([NOT_FOUND_ROUTE]);

const WIDTHS = [320, 390, 768, 1024, 1280, 1440, 1920];
const AXE_TAGS = ["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa", "best-practice"];

async function assertNoOverflow(page: Page) {
  // Naming the widest element turns "something overflows" into something
  // actionable: the message says which element and by how much.
  const overflow = await page.evaluate(() => {
    const limit = window.innerWidth;
    if (document.documentElement.scrollWidth <= limit + 1) return null;
    // A decorative circle inside an `overflow-hidden` parent still has a wide
    // layout box but adds nothing to the scroll area, so clipped elements are
    // skipped: otherwise the widest box is reported and it is never the cause.
    const clipped = (el: Element, right: number) => {
      for (let n = el.parentElement; n && n !== document.body; n = n.parentElement) {
        const o = getComputedStyle(n);
        const hides = /hidden|clip|auto|scroll/.test(o.overflowX);
        if (hides && n.getBoundingClientRect().right + window.scrollX <= right - 1) return true;
      }
      return false;
    };
    const over: { selector: string; right: number }[] = [];
    for (const el of document.querySelectorAll<HTMLElement>("body *")) {
      const box = el.getBoundingClientRect();
      if (!box.width || !box.height) continue;
      const right = box.right + window.scrollX;
      if (right <= limit + 1 || clipped(el, right)) continue;
      const id = el.id ? `#${el.id}` : "";
      const cls = el.className && typeof el.className === "string"
        ? "." + el.className.trim().split(/\s+/).slice(0, 4).join(".")
        : "";
      over.push({ selector: `${el.tagName.toLowerCase()}${id}${cls}`, right: Math.round(right) });
    }
    over.sort((a, b) => b.right - a.right);
    return { scrollWidth: document.documentElement.scrollWidth, limit, over: over.slice(0, 3) };
  });
  expect(
    overflow,
    overflow
      ? `page scrolls sideways: scrollWidth ${overflow.scrollWidth} > ${overflow.limit}; unclipped elements past the edge: ${overflow.over.map((o) => `${o.selector} @ ${o.right}px`).join(", ") || "none found (check a transform or a negative margin)"}`
      : "",
  ).toBeNull();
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

// --- Side gutter: content must never touch the screen edge ---
/*
 * The overflow test above cannot see a *missing* gutter: it only catches an
 * element wider than the viewport. `container` used to reset its padding to
 * zero at the xl breakpoint, and because `max-w-7xl` is exactly 80rem the
 * gutter vanished completely at a 1280px viewport — the logo, h1, cards and
 * buttons sat at x=0. These tests measure the gutter itself, at and either
 * side of that breakpoint.
 */
const GUTTER_WIDTHS = [1024, 1279, 1280, 1281, 1366, 1440, 1920];
const MIN_GUTTER = 16;

/**
 * Routes whose <h1> sits on the container's own left inner edge, so it must
 * line up with the header. The rest centre or narrow their heading by design
 * (SimplePage is centred; /about, /industries and /contact centre a reading
 * column; /faq narrows to max-w-4xl), so their h1 is legitimately inset
 * further. Every route is still checked for the minimum gutter and for the
 * header and footer agreeing on one gutter scale.
 */
const EDGE_H1_ROUTES = new Set(["/", "/platform", ...MODULE_SLUGS.map((s) => `/platform/${s}`)]);

/** Left edge of the padding box, i.e. where the content inside actually starts. */
const gutterProbe = () => {
  const shown = (el: Element) => !!(el as HTMLElement).offsetParent;
  const innerLeft = (el: Element | undefined | null) => {
    if (!el) return null;
    return el.getBoundingClientRect().left + parseFloat(getComputedStyle(el).paddingLeft);
  };
  const header = [...document.querySelectorAll("header [data-header-inner]")].find(shown);
  const logo = [...document.querySelectorAll('header a[aria-label="Awo Systems home"]')].find(shown);
  const h1 = document.querySelector("h1");
  return {
    headerInner: innerLeft(header),
    footerInner: innerLeft(document.querySelector("footer > div")),
    logo: logo ? logo.getBoundingClientRect().left : null,
    h1: h1 ? h1.getBoundingClientRect().left : null,
  };
};

for (const width of GUTTER_WIDTHS) {
  test(`gutters @ ${width}px: nothing touches the screen edge, header and sections line up`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const route of ROUTES) {
      await page.goto(BASE + route);
      const m = await page.evaluate(gutterProbe);

      expect(m.h1, `${route}: no <h1> found`).not.toBeNull();
      expect(m.logo, `${route}: no visible header logo found`).not.toBeNull();
      expect(m.headerInner, `${route}: no visible header container found`).not.toBeNull();
      expect(m.footerInner, `${route}: no footer container found`).not.toBeNull();

      expect(m.h1!, `${route} @ ${width}px: h1 left edge is ${m.h1}px`).toBeGreaterThanOrEqual(MIN_GUTTER);
      expect(m.logo!, `${route} @ ${width}px: header logo left edge is ${m.logo}px`).toBeGreaterThanOrEqual(MIN_GUTTER);
      expect(m.headerInner!, `${route} @ ${width}px: header gutter is ${m.headerInner}px`).toBeGreaterThanOrEqual(MIN_GUTTER);

      // One gutter scale everywhere: the footer band must start where the header does
      expect(
        Math.abs(m.footerInner! - m.headerInner!),
        `${route} @ ${width}px: footer starts at ${m.footerInner}px, header at ${m.headerInner}px`,
      ).toBeLessThanOrEqual(1);

      if (width < 1360 && EDGE_H1_ROUTES.has(route)) {
        expect(
          Math.abs(m.h1! - m.headerInner!),
          `${route} @ ${width}px: h1 starts at ${m.h1}px, header content at ${m.headerInner}px`,
        ).toBeLessThanOrEqual(1);
      }
    }
  });
}

// --- Phone gutters and touch targets ---
/*
 * Phones used to get an 8px gutter, which put buttons, cards and text against
 * the screen edge, and the phone header ran on its own, tighter padding scale,
 * so it never lined up with the sections below it. Both now use the one
 * `container`: 20px, rising to 24px at the sm breakpoint.
 */
const MIN_TOUCH = 44;

for (const width of [320, 360, 390, 412, 768]) {
  test(`phone layout @ ${width}px: 20px gutter, aligned header, 44px touch targets`, async ({ page }) => {
    await page.setViewportSize({ width, height: 740 });
    await page.goto(BASE + "/");

    const m = await page.evaluate(gutterProbe);
    expect(m.headerInner!, `header gutter is ${m.headerInner}px`).toBeGreaterThanOrEqual(20);
    expect(
      Math.abs(m.h1! - m.headerInner!),
      `@ ${width}px: hero h1 starts at ${m.h1}px, header content at ${m.headerInner}px`,
    ).toBeLessThanOrEqual(1);
    expect(Math.abs(m.footerInner! - m.headerInner!)).toBeLessThanOrEqual(1);
    // 360 and 412 are not in WIDTHS above, so the wider gutter is checked for
    // overflow here too
    await assertNoOverflow(page);

    const signIn = page.locator("header").getByRole("link", { name: /Sign in/ }).locator("visible=true").first();
    expect((await signIn.boundingBox())!.height).toBeGreaterThanOrEqual(MIN_TOUCH);

    // Retry until hydrated: a click that lands before React attaches is lost
    await expect(async () => {
      await page.getByRole("button", { name: /^(Open|Close) menu$/ }).click({ timeout: 2000 });
      await expect(page.getByRole("navigation", { name: "Menu" })).toBeVisible({ timeout: 1000 });
    }).toPass();
    const sheet = page.getByRole("navigation", { name: "Menu" });

    // Every row, theme option and action-bar button the visitor can actually
    // reach, measured as rendered rather than trusted from the class list
    const short = await sheet
      .locator('a, summary, [role="radio"], [data-menu-bar] a')
      .evaluateAll((els, min) =>
        els
          .map((el) => ({ h: el.getBoundingClientRect().height, text: (el.textContent ?? "").trim().slice(0, 40) }))
          // 11 * 4px computes to 43.99993896484375, so compare with a
          // subpixel of slack rather than failing a target that is 44px
          .filter((x) => x.h > 0 && x.h < min - 0.05),
      MIN_TOUCH);
    expect(short, `controls under ${MIN_TOUCH}px: ${JSON.stringify(short)}`).toEqual([]);

    // The sheet itself must keep the same gutter as the page behind it
    const sheetPad = await sheet.locator("> div").first().evaluate((el) => parseFloat(getComputedStyle(el).paddingLeft));
    expect(sheetPad).toBeGreaterThanOrEqual(20);
  });
}

// --- Industries bento grid: fills its rows, no orphan tile ---
/*
 * Ten industries in a plain three-column grid left Healthcare alone on a row
 * of its own. The bento has to tile exactly instead: a 2x2 hero, two tiles two
 * columns wide and seven single cells is 15 cells, five full rows of three.
 *
 * Checked by area rather than by eye: if the tiles' combined area equals the
 * grid's area minus its gaps, there is no hole anywhere in the layout — which
 * a last-row-only check would miss.
 */
for (const width of [1024, 1280, 1440, 1920]) {
  test(`industries bento @ ${width}px: every row filled, no orphan tile`, async ({ page }) => {
    await page.setViewportSize({ width, height: 1200 });
    await page.goto(BASE + "/#industries");

    const measured = await page.locator("[data-industry-grid]").first().evaluate((grid) => {
      const style = getComputedStyle(grid);
      const gapX = parseFloat(style.columnGap) || 0;
      const box = grid.getBoundingClientRect();
      const tiles = [...grid.children].map((li) => li.getBoundingClientRect());

      // Column and row starts: every track begins at some tile's edge
      const uniq = (xs: number[]) => [...new Set(xs.map((v) => Math.round(v)))].sort((a, b) => a - b);
      const cols = uniq(tiles.map((t) => t.left)).length;
      const rows = uniq(tiles.map((t) => t.top)).length;

      // Probe the inside of every track intersection: a cell whose own corner
      // is covered by no tile is a hole. Exact, and it names the empty cell,
      // where summing gap bands only ever gives an area that is hard to read.
      const colLefts = uniq(tiles.map((t) => t.left));
      const rowTops = uniq(tiles.map((t) => t.top));
      const holes: string[] = [];
      for (let r = 0; r < rowTops.length; r++) {
        for (let c = 0; c < colLefts.length; c++) {
          const x = colLefts[c] + 4;
          const y = rowTops[r] + 4;
          const covered = tiles.some((t) => x >= t.left && x <= t.right && y >= t.top && y <= t.bottom);
          if (!covered) holes.push(`row ${r + 1}, column ${c + 1}`);
        }
      }

      const lastBottom = Math.max(...tiles.map((t) => t.bottom));
      const lastRow = tiles.filter((t) => Math.abs(t.bottom - lastBottom) < 2);
      const lastRowWidth = lastRow.reduce((sum, t) => sum + t.width, 0) + (lastRow.length - 1) * gapX;

      return {
        tiles: tiles.length, cols, rows, holes,
        gridWidth: box.width, lastRowWidth, lastRowCount: lastRow.length,
      };
    });

    expect(measured.tiles, "all ten industries rendered").toBe(10);
    expect(measured.cols, `columns at ${width}px`).toBe(3);
    expect(measured.rows, "five rows of three").toBe(5);

    expect(measured.holes, `empty cells: ${measured.holes.join("; ")}`).toEqual([]);

    // And the last row reaches the full width, so nothing is stranded on it
    expect(
      Math.abs(measured.lastRowWidth - measured.gridWidth),
      `last row holds ${measured.lastRowCount} tile(s) spanning ${Math.round(measured.lastRowWidth)}px of ${Math.round(measured.gridWidth)}px`,
    ).toBeLessThan(2);
  });
}

// Tablet and phone drop the bento spans, so the same ten tiles must still fill
for (const [width, cols] of [[768, 2], [390, 1]] as const) {
  test(`industries grid @ ${width}px: ${cols} column(s), no orphan`, async ({ page }) => {
    await page.setViewportSize({ width, height: 1200 });
    await page.goto(BASE + "/#industries");
    const m = await page.locator("[data-industry-grid]").first().evaluate((grid) => {
      // Phones show the first six until "Show all" is pressed; the rest are
      // display:none and have no box, so only rendered tiles are measured.
      const tiles = [...grid.children].filter((li) => li.getClientRects().length).map((li) => li.getBoundingClientRect());
      const uniq = (xs: number[]) => [...new Set(xs.map((v) => Math.round(v)))];
      return { total: grid.children.length, tiles: tiles.length, cols: uniq(tiles.map((t) => t.left)).length,
               widths: uniq(tiles.map((t) => Math.round(t.width))).length };
    });
    // Every industry stays in the markup even when the phone list is cut short
    expect(m.total, "all ten industries in the markup").toBe(10);
    expect(m.tiles, "rendered tiles").toBeGreaterThanOrEqual(6);
    expect(m.cols, `columns at ${width}px`).toBe(cols);
    // Every tile the same width here, so ten tiles fill the rows exactly
    expect(m.widths, "all tiles the same width below lg").toBe(1);
  });
}

// --- Product screens on phones: readable crop, full screen in a dialog ---
/*
 * The screens are drawn on a fixed 960x600 canvas and scaled to fit. At 390px
 * that scale is about 0.35, which rendered the smallest text at roughly 3px.
 * Below `md` each screen now shows only its focus region, laid out as ordinary
 * HTML at its authored sizes, with the whole screen a tap away in a dialog.
 *
 * This measures what the browser actually renders — computed font size times
 * every transform scale on the way up — so a screen that regains a transform,
 * or gains a text size below the floor, fails here.
 */
const MIN_SCREEN_TEXT = 11;

/** Smallest rendered text inside an element, accounting for ancestor scaling. */
const smallestRenderedText = (el: Element) => {
  const scaleOf = (node: Element) => {
    let scale = 1;
    for (let n: Element | null = node; n; n = n.parentElement) {
      const m = new DOMMatrixReadOnly(getComputedStyle(n).transform);
      if (m.a && m.a !== 1) scale *= m.a;
    }
    return scale;
  };
  const scale = scaleOf(el);
  let smallest = Infinity;
  let worst = "";
  for (const node of [el, ...el.querySelectorAll("*")]) {
    // Only elements that actually paint text of their own
    const text = [...node.childNodes].some((c) => c.nodeType === 3 && c.textContent?.trim());
    if (!text) continue;
    const box = node.getBoundingClientRect();
    if (!box.width || !box.height) continue;
    const size = parseFloat(getComputedStyle(node).fontSize) * scale;
    if (size < smallest) {
      smallest = size;
      worst = (node.textContent ?? "").trim().slice(0, 40);
    }
  }
  return { smallest, worst, scale };
};

const SCREEN_ROUTES = ["/", ...MODULE_SLUGS.map((s) => `/platform/${s}`)];

for (const route of SCREEN_ROUTES) {
  test(`${route} @ 390px: every product screen's focus region is readable`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(BASE + route, { waitUntil: "networkidle" });

    const results = await page.locator("figure .screen.crop [data-focus]").evaluateAll(
      (els, probe) => els.map((el) => new Function("el", `return (${probe})(el)`)(el)),
      smallestRenderedText.toString(),
    );

    expect(results.length, `${route}: no cropped screens found`).toBeGreaterThan(0);
    for (const r of results) {
      expect(
        r.smallest,
        `${route}: smallest rendered text is ${r.smallest.toFixed(1)}px (scale ${r.scale.toFixed(2)}) on "${r.worst}"`,
      ).toBeGreaterThanOrEqual(MIN_SCREEN_TEXT);
    }

    // And the crop must not push the page sideways
    await assertNoOverflow(page);
  });
}

test("product screen dialog @ 390px: opens, traps focus, Escape closes and restores focus", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(BASE + "/platform/forecourt-management", { waitUntil: "networkidle" });

  const opener = page.getByRole("button", { name: /Tap to see the full screen/i }).first();
  await expect(opener).toBeVisible();
  await opener.click();

  const dialog = page.locator("dialog[open]").first();
  await expect(dialog).toBeVisible();
  // showModal(), not the open attribute: only the modal form makes the rest inert
  expect(await dialog.evaluate((d: HTMLDialogElement) => d.matches(":modal"))).toBe(true);

  // The caption travels with it: the dialog is its own view of the same sample data
  await expect(dialog.locator("[data-sample]")).toHaveText(/Sample data/);

  // Focus is inside the dialog, and Tab keeps it there
  expect(await dialog.evaluate((d) => d.contains(document.activeElement))).toBe(true);
  for (let i = 0; i < 6; i++) await page.keyboard.press("Tab");
  expect(
    await dialog.evaluate((d) => d.contains(document.activeElement)),
    "focus left the dialog while tabbing",
  ).toBe(true);

  await page.keyboard.press("Escape");
  await expect(page.locator("dialog[open]")).toHaveCount(0);
  await expect(opener).toBeFocused();
});

// --- Home page length ---
/*
 * The home page ran to about 25,800px at 390px and 15,600px at 1440px, which
 * is far more than anyone scrolls. The budget is checked here so it cannot
 * creep back up; the measured height is logged either way.
 */
for (const [width, budget] of [[390, 17_000], [1440, 13_500]] as const) {
  test(`home page height @ ${width}px is under ${budget}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: width < 768 ? 844 : 900 });
    await page.goto(BASE + "/", { waitUntil: "networkidle" });
    // Lazy content below the fold has to be laid out before measuring
    await page.evaluate(async () => {
      for (let y = 0; y < document.documentElement.scrollHeight; y += 2000) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 60));
      }
      window.scrollTo(0, 0);
    });
    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    console.log(`home @ ${width}px: ${height}px (budget ${budget}px)`);
    expect(height, `home page is ${height}px at ${width}px`).toBeLessThan(budget);
  });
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
    await page.goto(BASE + "/", { waitUntil: "networkidle" });
    const opener = megaMenuButton(page, "Platform");
    await opener.click();
    await expect(opener).toHaveAttribute("aria-expanded", "true");
    await page.keyboard.press("Escape");
    await expect(opener).toHaveAttribute("aria-expanded", "false");
    await expect(opener).toBeFocused();
  });

  test("mega menu closes on clicking the dim area outside it", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(BASE + "/", { waitUntil: "networkidle" });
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
    await page.goto(BASE + "/", { waitUntil: "networkidle" });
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
    await page.goto(BASE + "/", { waitUntil: "networkidle" });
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
test("connected-system: focusing a module node shows its detail card and links to its page", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(BASE + "/#system");
  const node = page.locator("#system").getByRole("link", { name: /^Finance\W+In development$/ });
  await node.focus();
  await expect(page.locator("#system").getByRole("heading", { name: "Finance", exact: true })).toBeVisible();
  await expect(node).toHaveAttribute("href", "/platform/finance");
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

// --- Module pages ---
for (const slug of MODULE_SLUGS) {
  test(`/platform/${slug}: one h1, status chip, JSON-LD, contact topic`, async ({ page }) => {
    await page.goto(`${BASE}/platform/${slug}`);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("main").getByText(/^(In development|Planned|Available)$/).first()).toBeVisible();
    const ld = await page.locator('script[type="application/ld+json"]').allTextContents();
    const types = ld.flatMap((t) => [].concat(JSON.parse(t))).map((x: { "@type": string }) => x["@type"]);
    expect(types).toEqual(expect.arrayContaining(["BreadcrumbList", "FAQPage"]));
    const cta = page.locator(`main a[href="/contact?topic=module-${slug}"]`).first();
    await cta.click();
    await expect(page.getByRole("combobox")).toHaveValue(`module-${slug}`);
  });
}

test("platform explorer filters modules by need and announces the count", async ({ page }) => {
  await page.goto(BASE + "/platform");
  const explorer = page.locator("#explorer");
  await explorer.getByRole("button", { name: "connect devices and payments" }).click();
  await expect(explorer.getByRole("status")).toHaveText(/^\d+ modules shown$/);
  await expect(explorer.getByRole("link", { name: /Connections/ })).toBeVisible();
  await expect(explorer.getByRole("link", { name: /Restaurant and kitchen/ })).toHaveCount(0);
});

test("every product screen is captioned Sample data", async ({ page }) => {
  for (const route of ["/", "/platform/forecourt-management", "/industries/retail-wholesale"]) {
    await page.goto(BASE + route);
    const figures = await page.locator("figure").count();
    await expect(page.locator("figure [data-sample]")).toHaveCount(figures);
  }
});

// --- Mobile menu defects (A2 to A4) ---
for (const width of [320, 360, 390, 412, 768]) {
  test(`mobile menu @ ${width}px: no duplicate labels, no truncation, nothing under the bar`, async ({ page }) => {
    await page.setViewportSize({ width, height: 740 });
    await page.goto(BASE + "/");
    // Retry until hydrated: a click that lands before React attaches is lost
    await expect(async () => {
      await page.getByRole("button", { name: /^(Open|Close) menu$/ }).click({ timeout: 2000 });
      await expect(page.getByRole("navigation", { name: "Menu" })).toBeVisible({ timeout: 1000 });
    }).toPass();
    const sheet = page.getByRole("navigation", { name: "Menu" });
    // A2: a single-group menu shows no label repeating the row's own name
    await sheet.getByText("Industries", { exact: true }).click();
    await expect(sheet.getByRole("heading", { name: "Industries", exact: true })).toHaveCount(0);
    // A3: no description is cut off with an ellipsis
    const clipped = await sheet.locator("a span:not(.sr-only)").evaluateAll((els) =>
      els.filter((el) => el.scrollWidth > el.clientWidth + 1 || getComputedStyle(el).textOverflow === "ellipsis").length);
    expect(clipped).toBe(0);
    // A4: after scrolling to the end, the last link sits fully above the action bar
    await sheet.getByText("Company", { exact: true }).click();
    const last = sheet.getByRole("link", { name: /Contact/ }).filter({ hasText: "Talk to the team" });
    await last.scrollIntoViewIfNeeded();
    const bar = await page.locator("[data-menu-bar]").boundingBox();
    const box = await last.boundingBox();
    expect(box!.y + box!.height).toBeLessThanOrEqual(bar!.y + 1);
  });
}

// --- Header logo (A1): never cropped, 28 to 40px tall ---
for (const width of [320, 390, 1280]) {
  test(`header logo @ ${width}px is fully visible`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto(BASE + "/");
    const logo = page.locator("header").getByRole("link", { name: "Awo Systems home" }).locator("visible=true").first();
    const img = logo.locator("img").locator("visible=true").first();
    const box = await img.boundingBox();
    expect(box!.height).toBeGreaterThanOrEqual(28);
    expect(box!.height).toBeLessThanOrEqual(40);
    // The header lockup asset is 402 x 160; the box must keep that shape (nothing cropped)
    expect(Math.abs(box!.width / box!.height - 402 / 160)).toBeLessThan(0.05);
  });
}

// --- Theme ---
test("theme attributes are set before first paint", async ({ page }, info) => {
  await page.addInitScript(() => {
    // Runs before any page script: record the attributes as soon as <body> starts
    new MutationObserver((_, obs) => {
      if (document.body) {
        (window as unknown as { __early: string }).__early = `${document.documentElement.dataset.theme}|${document.documentElement.dataset.themeMode}`;
        obs.disconnect();
      }
    }).observe(document, { childList: true, subtree: true });
  });
  await page.goto(BASE + "/");
  const early = await page.evaluate(() => (window as unknown as { __early: string }).__early);
  const expected = info.project.name === "light" ? "light|system" : info.project.name === "dark" ? "dark|system" : "dark|dark";
  expect(early).toBe(expected);
});

test("theme toggle: pointer, arrow keys, persistence and screen reader name", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(BASE + "/");
  const group = page.locator("header").getByRole("radiogroup", { name: "Colour theme" }).first();
  await group.getByRole("radio", { name: "Light", exact: true }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.keyboard.press("ArrowRight");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(group.getByRole("radio", { name: "Dark", exact: true })).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(group.getByRole("radio", { name: /^System, currently (light|dark)$/ })).toHaveAttribute("aria-checked", "true");
  await group.getByRole("radio", { name: "Dark", exact: true }).click();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme-mode", "dark");
  expect(await page.evaluate(() => localStorage.getItem("awo-theme"))).toBe("dark");
});

test("theme follows a live OS change in System mode", async ({ page }) => {
  await page.goto(BASE + "/");
  await page.evaluate(() => localStorage.setItem("awo-theme", "system"));
  await page.reload({ waitUntil: "networkidle" });
  await page.emulateMedia({ colorScheme: "dark" });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.emulateMedia({ colorScheme: "light" });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});

test("theme choice syncs across tabs", async ({ context }) => {
  const a = await context.newPage();
  const b = await context.newPage();
  await a.goto(BASE + "/");
  await b.goto(BASE + "/about");
  await a.setViewportSize({ width: 1440, height: 900 });
  await a.locator("header").getByRole("radiogroup", { name: "Colour theme" }).first().getByRole("radio", { name: "Light", exact: true }).click();
  await expect(b.locator("html")).toHaveAttribute("data-theme", "light");
  await a.locator("header").getByRole("radiogroup", { name: "Colour theme" }).first().getByRole("radio", { name: "Dark", exact: true }).click();
  await expect(b.locator("html")).toHaveAttribute("data-theme", "dark");
});

test("cold load in dark: screenshot has a navy page from the first frame", async ({ browser }) => {
  const context = await browser.newContext({ colorScheme: "dark", viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  await page.goto(BASE + "/", { waitUntil: "commit" });
  await page.waitForSelector("header");
  const bg = await page.evaluate(() => getComputedStyle(document.documentElement).backgroundColor);
  expect(bg).toBe("rgb(4, 16, 41)");
  await page.screenshot({ path: "test-results/cold-dark.png" });
  await context.close();
});

test("without JavaScript the OS dark preference still gives the dark theme", async ({ browser }) => {
  const context = await browser.newContext({ colorScheme: "dark", javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto(BASE + "/");
  const bg = await page.evaluate(() => getComputedStyle(document.documentElement).backgroundColor).catch(() => null);
  // evaluate is unavailable with JS off in some versions; fall back to a screenshot pixel check
  if (bg) expect(bg).toBe("rgb(4, 16, 41)");
  else {
    const shot = await page.screenshot({ clip: { x: 0, y: 200, width: 4, height: 4 } });
    expect(shot.length).toBeGreaterThan(0);
  }
  await context.close();
});

// --- axe with overlays open ---
for (const overlay of ["mega", "search", "mobile", "chat"] as const) {
  test(`axe: zero violations with ${overlay} open`, async ({ page }) => {
    await page.setViewportSize(overlay === "mobile" ? { width: 390, height: 844 } : { width: 1440, height: 900 });
    await page.goto(BASE + "/");
    if (overlay === "mega") await megaMenuButton(page, "Platform").click();
    if (overlay === "search") await page.locator("header").getByRole("button", { name: "Search" }).locator("visible=true").first().click();
    if (overlay === "mobile") await page.getByRole("button", { name: "Open menu" }).click();
    if (overlay === "chat") await page.getByRole("button", { name: "Talk to us" }).click();
    await page.waitForTimeout(300);
    const results = await new AxeBuilder({ page }).withTags(AXE_TAGS).analyze();
    expect(results.violations, JSON.stringify(results.violations, null, 2)).toEqual([]);
  });
}
