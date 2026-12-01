# Tillora marketing website

A responsive marketing site built with Next.js, TypeScript, Tailwind CSS and Lucide icons.
Its layout and behaviour follow an audit of https://dukatrack.com/ as it rendered at 1280, 768
and 390px wide. The brand, copy, product screens and artwork are new. "Tillora" is a working name.

## Run it

Requires Node 20.9 or newer.

```bash
npm install
npm run dev                      # http://localhost:3000
npm run build && npm start       # production
npm run typecheck
```

## Settings

Copy `.env.example` to `.env.local`. Values are read at build time, so rebuild after a change.

| Variable | Effect when unset |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Share links and SEO addresses point to localhost. Set it before launch |
| `NEXT_PUBLIC_APP_URL` | Sign in opens an explanation page; Try for free opens the contact form |
| `NEXT_PUBLIC_SALES_EMAIL` | `hello@tillora.example` is shown, which receives nothing |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | WhatsApp asks the visitor to pick a contact |
| `NEXT_PUBLIC_PHONE` | The call options open the contact form instead |
| `NEXT_PUBLIC_SOCIAL_*` | The footer shows share buttons instead of profile links |

## Where things live

```
src/config/site.ts       brand name, tagline, contacts
src/content/             repeated copy, navigation, plans, questions, search index
src/components/ui/       buttons, headings, backgrounds, accordion, action links
src/components/layout/   header, menus, search, announcement, section menu, chat button, footer
src/components/sections/ one file per page section
src/components/screens/  product screens drawn in HTML
src/app/globals.css      colour, radius, shadow and motion tokens
src/assets/fonts/        font files for the social share image (see LICENSE there)
```

Some section headings and leads are written inside their section file.

## Forms

The form is on `/contact`. There is no server and nothing is stored. It validates in the browser, then offers a
`mailto:` or WhatsApp link with the message filled in. The visitor sends it. To collect
enquiries yourself, add a server action or API route in `ContactForm.tsx`, with spam
protection and a reviewed privacy policy.

## Before launch

- [ ] Check that the name is free to use (trademark, company name, domain).
- [ ] Replace the sample prices in `src/content/home.ts`.
- [ ] Replace the placeholder testimonials with real quotes you have permission to use.
- [ ] Confirm every product claim in the copy and FAQ against the real product.
- [ ] Change an integration's "Planned" label only once it works.
- [ ] Replace the product screens' sample data, or use real screenshots.
- [ ] Replace the drawn setup panel with a licensed photo if wanted.
- [ ] Set real support hours in `src/components/layout/ChatWidget.tsx`.
- [ ] Rewrite the announcement text in `src/content/home.ts`.
- [ ] Write the placeholder pages in `src/content/info.ts`, including privacy and terms.
- [ ] Test in Safari, Firefox and on real phones.

## Known behaviour

- "Talk to us" lists ways to reach the team. It is not a live chat.
- The play button on the first screen opens a slideshow of product screens, not a video.
- Page content runs to the window edge at exactly 1280px wide, as the reference does.
  Change `container` in `src/components/ui/SectionHeading.tsx` if you want a margin there.
