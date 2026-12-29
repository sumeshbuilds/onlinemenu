# Noor Haveli — Digital Menu

A premium, mobile-first digital menu card for **Noor Haveli**, a fictional Indian hotel and family restaurant on Amer Road, Jaipur (est. 1978).

The page is a single static site with no build step and no framework runtime. It presents the hotel courtyard banner, a custom crest logo, Chef's picks, five menu courses with diet markers and INR prices, and a footer with visit information and social channels — all wrapped in an ivory paper card over a wine-and-gold Indian jaali background.

The bespoke design system lives in `styles.css`. Tailwind CSS is loaded from its Play CDN (`cdn.tailwindcss.com`, pinned to 3.4.17) with preflight disabled and the Noor Haveli brand tokens (`wine-*`, `gold-*`, `paper-*`, `font-display`, `font-body`, `shadow-card`) available as utility classes. Utility classes are used for the skip link, stage credit and toast, so the two systems can be mixed without a build step.

## Run it

Requires Node.js 18 or newer. No `npm install` is needed.

```bash
npm start
# → Noor Haveli menu is running at http://127.0.0.1:4173
```

`PORT` and `HOST` can be overridden: `PORT=8080 npm start`.

You can also serve the folder with any static file server, or open `index.html` directly — the only features that prefer HTTP are the QR "copy link" convenience and loading the Tailwind CDN script. Without the CDN the core layout, menu and artwork stay fully styled from `styles.css`; only the Tailwind-styled skip link and credit line fall back to plain text and the toast stays hidden.

## Deploy on Vercel

The repository is a static site, so Vercel can serve it as-is with no build step. `vercel.json` pins the project to the "Other" framework preset, skips the build, serves files from the repository root, and adds caching and security headers.

1. Push this repository to GitHub.
2. In Vercel choose **Add New → Project** and import the repository.
3. Keep the defaults from `vercel.json` (Framework Preset: Other, Build Command: none, Output Directory: `.`) and deploy.

Or from the command line: `npx vercel --prod`.

Deploy the whole repository — `styles.css`, `script.js`, `vendor/`, `assets/` and `index.html` must all be present. If the page ever loads without styling, the stylesheet or assets are missing from that deployment/preview; check that the site was deployed from the repository root and that `/styles.css` returns 200.

## What's on the page

- **Courtyard banner** with a glass status chip (open hours + table number) and quick actions for call, directions and share.
- **Crest logo** (inline SVG) overlapping the banner and the paper card, followed by the hotel identity, hours, address and calls to action.
- **Sticky section dock** with scroll-spy so guests can jump between Chef's picks, Starters, Veg mains, Non-veg, Breads & rice and Desserts. It lives inside the menu, so it never covers the footer.
- **Chef's picks rail** — five photo cards (horizontal scroll-snap on tablet/mobile, five-column grid on desktop). Selecting a card opens a dish detail dialog.
- **Menu courses** — 21 dishes in two-column editorial lists (single column on mobile) with veg / non-veg markers, dotted price leaders, descriptions and Chef's pick / Spicy tags.
- **Filter & search** — All / Veg / Non-Veg segmented filter and live search (matches name, description and tags across multiple words). Empty sections and dock tabs hide automatically, a result count updates live, and a designed empty state offers to clear search and filters.
- **Share dialog** — a QR code (generated at runtime from the current page URL) and a copy-link button with confirmation feedback.
- **Footer** — Visit us (address, hours, reservations, directions, call) plus Follow the Haveli (Instagram, Facebook, WhatsApp, YouTube), credits and back-to-top.

Demo data: the phone number, social handles and some prices/copy are fictional. Call and social buttons show a toast explaining they are demo links; directions opens Google Maps for Amer Road, Jaipur.

## Project structure

```
index.html               Markup, Tailwind CDN config, SVG icon sprite, crest artwork, dialogs
styles.css               Design tokens, fonts, layout, components, motion, responsive rules
script.js                Menu data + rendering, filtering/search, dock scroll-spy, dialogs, QR, toasts
server.mjs               Tiny zero-dependency static server (npm start)
vercel.json              Vercel static hosting config: no build, root output, cache & security headers
package.json             Scripts only — no dependencies
vendor/qrcode.js         qrcode-generator 2.0.4 (MIT) — QR matrices rendered as inline SVG
assets/fonts/            Self-hosted Outfit + DM Sans (woff2, latin & latin-ext)
assets/images/           Banner + five Chef's picks photos (Pexels)
assets/patterns/         Original SVG patterns: jaali lattice, paper buti, footer buti
assets/favicon.svg       Medallion favicon
```

Tailwind Play CDN notes: the script is a development-oriented, zero-build CDN that compiles utilities in the browser. It is used here because it lets the site stay a plain static folder on Vercel. If the project later moves to a bundled build, install Tailwind properly and compile the same theme tokens from `index.html`'s `tailwind.config` into a static stylesheet. The core layout and artwork do not depend on Tailwind being reachable; only the three utility-styled pieces listed above do.

## Editing the menu

All dishes live in `COURSES` at the top of `script.js`. Each item supports:

| Field | Notes |
| --- | --- |
| `id` | Unique slug, used for dialogs and data attributes |
| `name`, `desc` | Dish title and full description |
| `short` | Optional two-line note for Chef's picks cards |
| `price` | Number in INR, rendered with the ₹ glyph in DM Sans |
| `veg` | `true` or `false` — drives the diet marker, filter and empty-state copy |
| `tags` | Any of `pick` (appears in Chef's picks + menu) and `spicy` |
| `image`, `imageAlt`, `imagePos` | Photo, alt text and object-position for picks |

Sections, tabs, counts, search and the diet filter all derive from this data, so adding or removing dishes needs no markup changes. The QR code always encodes the page's own URL.

## Accessibility & performance notes

- Semantic landmarks, one `h1`, a skip link, visible `:focus-visible` rings and labelled icon buttons.
- Native `<dialog>` modals: focus moves inside, Escape and backdrop click close, and focus returns to the control that opened them.
- Scroll-spy and filtering use `aria-current`, `aria-pressed` and `aria-live` status text; search does not steal focus while typing.
- `prefers-reduced-motion` removes animation and smooth scrolling.
- Self-hosted variable fonts with `font-display: swap`, preloaded banner, lazy-loaded picks, and original lightweight SVG patterns instead of bitmap textures.
- Checked for no horizontal overflow from 320 px to 1440 px and at 200% zoom.

## Credits & licenses

- **Photography** — free to use under the [Pexels license](https://www.pexels.com/license/):
  - Banner: Pexels photo 33726142
  - Picks: 33430556 (paneer tikka), 36701439 (malai tikka), 28674561 (dal), 28674565 (laal maas), 33430555 (phirni)
- **Fonts** — [Outfit](https://fonts.google.com/specimen/Outfit) and [DM Sans](https://fonts.google.com/specimen/DM+Sans), SIL Open Font License 1.1, files self-hosted from Google Fonts.
- **QR code** — [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) 2.0.4, MIT license (header retained in `vendor/qrcode.js`).
- **Tailwind CSS** — Play CDN 3.4.17, MIT license, loaded from `cdn.tailwindcss.com` for utility classes.
- **Illustration & patterns** — crest, icon sprite, jaali and buti patterns, favicon created for this project.

Noor Haveli is a fictional brand created for this menu concept demo. Names, prices, phone number and social handles are placeholders.
