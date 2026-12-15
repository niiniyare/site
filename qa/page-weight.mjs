#!/usr/bin/env node
/**
 * Transferred bytes and request count for a route at a given viewport, measured
 * from a real browser so that CSS-fetched assets and runtime requests are
 * counted, not only the ones visible in the HTML.
 *
 *   npm run build && npm start &
 *   QA_BASE_URL=http://localhost:3000 node qa/page-weight.mjs 390
 *
 * Prints one line per route. Run it on both sides of a change to see whether
 * the change moved page weight. PW_CHROMIUM_PATH points at another Chromium
 * binary if the bundled one cannot run.
 */
import { chromium } from "@playwright/test";

const base = process.env.QA_BASE_URL ?? "http://localhost:3000";
const width = Number(process.argv[2] ?? 390);
const routes = process.argv.slice(3);
const paths = routes.length ? routes : ["/", "/platform", "/platform/point-of-sale", "/faq"];

const browser = await chromium.launch(process.env.PW_CHROMIUM_PATH ? { executablePath: process.env.PW_CHROMIUM_PATH } : {});
const context = await browser.newContext({ viewport: { width, height: width < 768 ? 844 : 900 } });
const page = await context.newPage();

const kind = (url, type) =>
  type === "document" ? "html"
  : type === "stylesheet" || url.endsWith(".css") ? "css"
  : type === "script" || url.endsWith(".js") ? "js"
  : type === "image" || /\.(png|jpe?g|svg|webp|avif|ico)$/.test(url) ? "img"
  : type === "font" || /\.(woff2?|ttf|otf)$/.test(url) ? "font"
  : "other";

const pad = (n) => (n / 1024).toFixed(1).padStart(8);
console.log(`Page weight at ${width}px (${base})`);
console.log("route".padEnd(30) + "reqs" + "html".padStart(9) + "css".padStart(9) + "js".padStart(9) + "img".padStart(9) + "font".padStart(9) + "other".padStart(9) + "TOTAL".padStart(10) + "  scrollH");

for (const route of paths) {
  const bytes = { html: 0, css: 0, js: 0, img: 0, font: 0, other: 0 };
  let requests = 0;

  const onResponse = async (response) => {
    requests++;
    try {
      // Transferred size, as the browser received it (compressed)
      const encoded = Number(
        (await response.headerValue("content-length")) ??
          (await response.body().then((b) => b.length).catch(() => 0)),
      );
      bytes[kind(response.url(), response.request().resourceType())] += Number.isFinite(encoded) ? encoded : 0;
    } catch {
      /* a response that never completed contributes nothing */
    }
  };

  page.on("response", onResponse);
  await page.goto(base + route, { waitUntil: "networkidle" });
  const scrollH = await page.evaluate(() => document.documentElement.scrollHeight);
  page.off("response", onResponse);

  const total = Object.values(bytes).reduce((a, b) => a + b, 0);
  console.log(
    route.padEnd(30) +
      String(requests).padStart(4) +
      pad(bytes.html) + pad(bytes.css) + pad(bytes.js) + pad(bytes.img) + pad(bytes.font) + pad(bytes.other) +
      pad(total) + "k" +
      String(scrollH).padStart(9) + "px",
  );
}

await context.close();
await browser.close();
