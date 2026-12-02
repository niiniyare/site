# qa/

QA scripts for the Awo Systems site. Nothing here ships in the production build (`tsconfig.json`
excludes `qa/`, and these files are never imported by `src/`). Run everything via `make qa` /
`make qa-links` / `make qa-browser` (see the project README's "Quality checks" section), or
directly as shown below.

## `crawl-links.mjs` — dependency-free link crawl

No install needed; uses only built-in `fetch`. Point it at a running production (or dev) server:

```bash
npm run build && npm start &
node qa/crawl-links.mjs http://localhost:3000
```

Exits non-zero and lists every broken internal link if any non-2xx response is found. Runs
anywhere, including this project's own Termux/Android dev sandbox.

## `site.spec.ts` — full browser/a11y suite

This is the deliverable the design brief's QA section asks for: a Playwright script covering, at
320/390/768/1024/1280/1440/1920px on every route — no horizontal overflow, header fits, no console
errors, every interactive feature in the functionality checklist, and `axe-core`
(wcag2a/wcag2aa/wcag21aa/wcag22aa/best-practice) with zero violations on every route and with
menus, search, dialogs and the chat widget open. `@playwright/test` and `@axe-core/playwright` are
already installed as devDependencies, and `playwright.config.ts` at the repo root points at it.

**It cannot run in this project's own development environment.** That's been confirmed directly,
not just guessed from a missing Chromium binary: `npx playwright install --with-deps chromium`
installs successfully even in this Termux/Android sandbox, but launching it fails with Playwright's
own `Error: Unsupported platform: android` — a hard platform rejection, not a missing dependency.
It runs for real in `.github/workflows/ci.yml` on every push and pull request against `main`. To
run it yourself wherever a browser is available (a normal Linux/macOS/Windows machine):

```bash
npx playwright install --with-deps chromium
npm run build && npm start &
npx playwright test
```

Set `QA_BASE_URL` to point at a different running server (CI does this automatically).
