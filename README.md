# Awo Systems marketing website

A responsive marketing site for **Awo Systems** — "Let Complexity Find Its Order." — built with
Next.js, TypeScript, Tailwind CSS and Lucide icons. It keeps the layout and interaction patterns of
an earlier structural prototype (header, mega menus, search, FAQ, contact handoff, product-screen
tour) but the brand, palette, type, information architecture, copy, screens and artwork are new and
specific to Awo.

## Run it

Requires Node 20.9 or newer.

```bash
make install   # or: npm install
make dev       # or: npm run dev        — http://localhost:3000
make build     # or: npm run build
make start     # or: npm start          — serves the build from `make build`
make typecheck # or: npm run typecheck
make help      # list every target
```

`npm run dev`/`build`/`start`/`typecheck` and the equivalent `make` targets both resolve to the
same platform-aware scripts in `scripts/`: on Termux/Android they pass `--webpack` to `next dev`/
`next build` (the default bundler needs a native binary that some Termux installs don't have;
`next start` never accepts `--webpack`, so it's never added there), and on a normal computer no
flag is added, leaving Next's own default bundler in charge. `make` targets and the `postinstall`
hook also run `scripts/fix-shebangs.mjs`, which auto-corrects a real Termux bug: a `#!/usr/bin/env
node` shebang fails outright on Termux installs that don't symlink `/usr/bin/env` to the standard
path, breaking `node_modules/.bin/*` and even the global `npm`/`npx` launchers themselves. The fix
is idempotent and a no-op everywhere else, so it's safe to leave wired into every target.

## Settings

Copy `.env.example` to `.env.local`. Values are read at build time, so rebuild after a change.

| Variable | Effect when unset |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Share links and SEO addresses point to localhost. Set it before launch |
| `NEXT_PUBLIC_APP_URL` | Sign in opens an explanation page; Book a demo opens the contact form |
| `NEXT_PUBLIC_SALES_EMAIL` | `hello@awosystems.example` is shown, which receives nothing |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | WhatsApp asks the visitor to pick a contact |
| `NEXT_PUBLIC_PHONE` | The call options open the contact form instead |
| `NEXT_PUBLIC_SOCIAL_*` | The footer shows share buttons instead of profile links |

## Where things live

```
src/config/site.ts       brand name, tagline, contacts
src/content/              navigation, home-page content, industries, FAQ, info placeholders, search
src/components/ui/        buttons, headings, Ribbon motif, backdrops, accordion, logo
src/components/layout/    header, mega menus, mobile sheet, progress rail, chat widget, footer
src/components/sections/  one file per home-page section
src/components/screens/   product screens drawn in HTML (dashboard, POS, forecourt, group, reports)
src/app/                  routes: /, /platform, /about, /industries(/[slug]), /faq, /contact, /sign-in, /info/[slug]
src/app/globals.css       colour, radius, shadow and motion tokens (the @theme block)
src/assets/fonts/         Manrope font file for the social share image (see LICENSE there)
public/brand/             processed logo/icon exports used by the Logo component and metadata
design/source/            the owner's original logo files, untouched
scripts/                  platform detection, the Termux auto-fix, and the dev/build/start/typecheck runner
qa/                       the link crawler and the full Playwright/axe suite (see "Quality checks" below)
Makefile                  `make help` for every target
.github/workflows/ci.yml  CI: typecheck, build, audit, link crawl, Playwright + axe
```

### Editing the logo or palette

The real Awo Systems logo files are kept untouched in `design/source/`. Everything the site
actually renders is derived from them into `public/brand/` (light/dark lockups, the header-only
"Awo" crop, the ribbon-mark icon). To change the logo, replace the files in `design/source/` and
regenerate the `public/brand/` exports (ImageMagick crop/alpha-mask steps — see git history on
`public/brand/` for the exact commands used). The palette in `src/app/globals.css`'s `@theme` block
was sampled from these files with a pixel sampler; re-sample if the logo changes materially.

### Editing content

- Brand name, tagline, contact fallbacks: `src/config/site.ts`
- Home-page section copy and data: `src/content/home.ts`
- The ten industries (titles, copy, FAQ, related links): `src/content/industries.ts`
- Site-wide navigation and footer links: `src/content/navigation.ts`
- FAQ: `src/content/faq.ts`
- Placeholder pages (privacy, terms, security, status, careers, partners, guides):
  `src/content/info.ts`

## Forms

The form is on `/contact`. There is no server and nothing is stored. It validates in the browser,
then offers a `mailto:` or WhatsApp link with the message filled in. The visitor sends it. To
collect enquiries yourself, add a server action or API route in `ContactForm.tsx`, with spam
protection and a reviewed privacy policy.

## Before launch

- [ ] Check that "Awo Systems" is free to use (trademark, company name, domain).
- [ ] Confirm the final logo files in `design/source/` are the ones to ship; re-derive `public/brand/`
      if the owner supplies a revised version.
- [ ] Replace the drawn product screens in `src/components/screens/` with real Awo ERP screenshots,
      or confirm the sample data stays clearly labelled as sample.
- [ ] Set a real pricing model (or keep "talk to us for a quote") — `src/components/sections/Pricing.tsx`
      and `src/content/home.ts`'s `plans` currently carry no invented prices.
- [ ] Replace the "Customer stories coming soon" placeholder in `Outcomes.tsx` with real, consented
      stories once they exist.
- [ ] Decide which industries to lead with in the header's Industries menu and the home bento grid,
      if all ten shouldn't carry equal weight.
- [ ] Confirm every integration's "Planned" vs. "By design" label in `src/content/home.ts`'s `tools`
      array against what is actually built before launch.
- [ ] Set real support hours and contact details — `src/components/layout/ChatWidget.tsx` and the
      `NEXT_PUBLIC_*` env vars (phone, WhatsApp, sales email).
- [ ] Write the placeholder pages in `src/content/info.ts`, including privacy and terms.
- [ ] Test in Safari, Firefox and on real phones.

## Quality checks

```bash
make audit        # or: npm audit --omit=dev
make qa-links      # a real, dependency-free crawl of every internal link against a running server
make qa-browser     # the full Playwright/axe suite — needs a real browser host (see below)
make qa            # both of the above
```

`qa-links` only needs built-in `fetch`, so it runs anywhere, including this project's own
Termux/Android dev sandbox — confirmed: 33 internal paths, zero broken links. `qa-browser` installs
Chromium and runs `qa/site.spec.ts` (every route at 320–1920px: no overflow, no console errors, axe
`wcag2a`/`wcag2aa`/`wcag21aa`/`wcag22aa`/`best-practice`, and the full interactive-feature
checklist). It cannot run inside Termux/Android — confirmed directly: Playwright itself refuses
with `Unsupported platform: android`, not just a missing-Chromium guess — but it runs in
`.github/workflows/ci.yml` on every push and pull request against `main`, where a normal Linux
runner provides the browser this sandbox can't.

## Known behaviour

- "Talk to us" lists ways to reach the team. It is not a live chat.
- Every product screen is hand-drawn HTML with invented sample data, not a screenshot.
- Page content runs to the window edge at exactly 1280px wide; adjust `container` in
  `src/components/ui/SectionHeading.tsx` if a margin is wanted there.
