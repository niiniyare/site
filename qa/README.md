# qa/

QA scripts for the Awo Systems site. Nothing here ships in the production build (`tsconfig.json`
excludes `qa/`, and these files are never imported by `src/`).

## `crawl-links.mjs` — dependency-free link crawl

No install needed; uses only built-in `fetch`. Point it at a running production (or dev) server:

```bash
npm run build && npm start &
node qa/crawl-links.mjs http://localhost:3000
```

Exits non-zero and lists every broken internal link if any non-2xx response is found.

## `site.spec.ts` — full browser/a11y suite

This is the deliverable the design brief's QA section asks for: a Playwright script covering, at
320/390/768/1024/1280/1440/1920px on every route — no horizontal overflow, header fits, no console
errors, every interactive feature in the functionality checklist, and `axe-core`
(wcag2a/wcag2aa/wcag21aa/wcag22aa/best-practice) with zero violations on every route and with
menus, search, dialogs and the chat widget open.

**It has not been run in this project's own development environment** (a sandboxed shell with no
Chromium binary and no way to install one). To run it for real, wherever a browser is available:

```bash
npm install -D @playwright/test @axe-core/playwright
npx playwright install chromium
npm run build && npm start &
npx playwright test qa/site.spec.ts
```
