#!/usr/bin/env node
/**
 * Captures docs/screenshots/: home, /platform and every module page, in light
 * and dark, at 1440, 1280, 768 and 390px. Home and /platform are captured full
 * length; module pages as their first screen (hero, status and product screen).
 *
 *   npm run build && npm start &
 *   QA_BASE_URL=http://localhost:3000 node qa/screenshots.mjs
 *
 * PW_CHROMIUM_PATH points at another Chromium binary if the bundled one cannot run.
 */
import { mkdirSync } from "node:fs";
import { chromium } from "@playwright/test";

const base = process.env.QA_BASE_URL ?? "http://localhost:3000";
const out = new URL("../docs/screenshots/", import.meta.url).pathname;
const modules = [
  "erp-core", "finance", "inventory", "business-intelligence", "multi-branch",
  "data-ownership", "point-of-sale", "restaurant-kitchen", "forecourt-management", "connections",
];
const pages = [
  { name: "home", path: "/", full: true },
  { name: "platform", path: "/platform", full: true },
  ...modules.map((m) => ({ name: `module-${m}`, path: `/platform/${m}`, full: false })),
];

mkdirSync(out, { recursive: true });
const browser = await chromium.launch(process.env.PW_CHROMIUM_PATH ? { executablePath: process.env.PW_CHROMIUM_PATH } : {});
for (const theme of ["light", "dark"]) {
  for (const width of [1440, 1280, 768, 390]) {
    const context = await browser.newContext({ viewport: { width, height: width < 768 ? 844 : 900 }, colorScheme: theme, reducedMotion: "reduce" });
    const page = await context.newPage();
    for (const { name, path, full } of pages) {
      await page.goto(base + path, { waitUntil: "networkidle" });
      await page.screenshot({ path: `${out}${name}-${theme}-${width}.png`, fullPage: full && (width === 1440 || width === 390) });
    }
    await context.close();
  }
}
await browser.close();
console.log(`Saved ${pages.length * 8} screenshots to docs/screenshots/`);
