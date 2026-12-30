# Adda — Biryani se Coffee Tak, Sambalpur

A mobile-first digital menu card for **Adda**, the biryani-to-coffee eatery on Over Bridge Road, Fatak, Budharaja, Sambalpur. The design is pulled from the room itself: cobalt brick walls, yellow tables and orange chairs, with poster-scale type and a cream paper menu card.

This folder is a **standalone zero-build static site**. It does not share code with the Noor Haveli site at the repository root.

## Run it

```powershell
cd adda-sambalpur
node server.mjs          # http://127.0.0.1:4174
# or: npm start / PORT=5000 node server.mjs
```

No install step and no dependencies. For production, deploy this folder as the site root to any static host (Vercel config is included in `vercel.json`). The site's canonical base URL is **`https://addasambalpur.devance.in/`** — if that domain ever changes, update the absolute URLs in `index.html` (canonical, Open Graph, Twitter, JSON-LD), `sitemap.xml` and `robots.txt`.

## What is on the page

| Section | What it does |
| --- | --- |
| Hero | Brand, live **open / closed** status in Indian Standard Time, two CTAs, overlapping photo prints and a rotating badge. |
| Ticker | Scrolling strip of dishes and coolers (pauses on hover, static under reduced motion). |
| Favourites | Four photo cards that clear any active filters, jump to the dish and flash-highlight it on the card. |
| Full menu | All **104 dishes** (101 printed + 3 online summer specials) in 15 sections. Live search with spelling aliases, All / Veg / Non-veg filter, scroll-spy category chips, two-column dish grid (one column on phones), live result count, empty state with reset. |
| Order | Zomato, Swiggy and call / WhatsApp cards with real ratings, plus a note on the online summer specials. |
| Photos | Six real photos in a bento grid that open in a lightbox. |
| Visit | Address, hours, phone, directions and a landmark card. |
| FAQ | Seven plain-language answers (location, hours, ordering, menu prices, vegetarian options, popular dishes, online vs in-store pricing) with matching `FAQPage` structured data. |
| Share | Native `<dialog>` share sheet with a QR code generated client-side, copy-link and WhatsApp share. |
| Mobile | Fixed bottom quick bar (Menu · Call · Order on Zomato) below 760 px. |

## Verified business details

- **Name:** Adda — Biryani se Coffee Tak (Swiggy and magicpin list it as *Adda Biriyani Hub*)
- **Address:** Over Bridge Road, Fatak, Budharaja, Sambalpur, Odisha 768003 (Google lists "FXHH+M6H, Over Bridge, Road, Fatak, Budharaja")
- **Phone:** +91 88959 18224 (Google and Zomato)
- **Coordinates:** 21.4791751, 83.9781192
- **Hours:** every day, 10:00 am – 4:00 pm and 6:00 pm – 10:00 pm (Google, corroborated by Restaurant Guru)
- **Zomato:** <https://www.zomato.com/sambalpur/adda-sambalpur-locality/order> — delivery 4.2★ (7,000+ ratings); dining 4.0 (33). Zomato's page timing says 11 am – 10:30 pm, which conflicts with Google; the site uses Google's hours.
- **Swiggy:** <https://www.swiggy.com/city/sambalpur/adda-biriyani-hub-budharaja-phatak-rest224745> — 4.2★, 1.6K+ ratings
- **Google Maps:** [place listing](https://www.google.com/maps/place?q=place_id:ChIJN3nva4kWIToR2YkzvS8oxPM) · [directions](https://www.google.com/maps/dir/?api=1&destination=21.4791751,83.9781192)
- **magicpin:** <https://magicpin.in/Sambalpur/Danipali/Restaurant/Adda-Biryani-Hub/store/2c9762/menu>

Ratings, hours and online prices are a **snapshot taken in December 2026**; re-check before launch and update the text in `index.html`, the data in `script.js` and `HOURS` in `script.js` if anything has changed.

### Things that were deliberately not used

- **No official Instagram or Facebook page could be verified** after repeated searches, so none is linked or invented. The footer and order section only link to verified platforms: Zomato, Swiggy, Google Maps, magicpin, phone and WhatsApp.
- **WhatsApp:** the link opens `wa.me/918895918224`, the number listed on Google and Zomato. A WhatsApp Business registration for that number was not independently verified, so treat it as "message the listed number" rather than a guaranteed WhatsApp ordering line.
- **magicpin's phone number** (+91 99897 39118) and its WhatsApp lead number differ from Google/Zomato; they were not used.
- **Google's 3.2★ rating** (170 reviews) is not advertised; the site shows the Zomato and Swiggy delivery ratings instead.
- No awards, "since 19xx" history, FSSAI number or delivery radius were invented.

## The menu

Transcribed from the customer's photo of the printed in-store card: **101 dishes across 14 sections**. The card spells "Biriyani"; it is normalised to "Biryani" in the UI. Search accepts both, plus "chilli" for "Chilly".

1. Snacks (5) · 2. Chinese Delight Veg (10) · 3. Soup Corner (5) · 4. Roti & Paratha (10) · 5. Dal (4) · 6. Steamed Rice (6) · 7. Saath Saath (10) · 8. Veg Delights (13) · 9. Chinese Delights (7) · 10. Biryani (7) · 11. Tandoor (6) · 12. Non-Veg Starters (8) · 13. Non-Veg Curries (8) · 14. Special Privilege (2)

Plus **Summer Special (3, online only):** Cold Coffee with Ice-Cream ₹109 · Cold Coffee ₹89 · Lassi ₹109 — taken from Adda's Zomato online menu, not the printed card, and labelled "Zomato online menu" on the page.

Transcription notes:

- **Prices are the printed in-store rates.** Zomato's online menu carries different prices (for example Chicken Biryani ₹255, Chicken Mughlai ₹309, Egg Biryani ₹189, Paneer Biryani ₹239, Tandoori Chicken ₹365). The page tells readers this and does not mix the two price lists.
- **Glare on the card photo:** the *Veg Delights* block was read from enhanced crops. **Veg Latpat ₹150** is the least certain figure — confirm at the counter. Everything else in that block was clearly legible.
- **Mushroom 65 (₹190)** is printed twice on the card (Chinese Delight Veg and Veg Delights) and appears twice here, as printed.
- **Chicken Biryani** is printed twice — Hyderabadi style at ₹170 and a ₹150 plate at the bottom of the section. Both are listed; the hero says "from ₹150".
- **B/L and B** on starters (Chilly Chicken, Chicken Pakoda, Chicken Manchurian) are the card's portion codes. The site does not claim what they stand for; the notes say the kitchen will confirm whether that means boneless or bone-in.
- "Paneer Btr Masala" is shown as "Paneer Butter Masala"; portion notes like "8 pc", "6 pcs", "2 pcs" are kept next to the dish name.

## Photos and fonts

All photos are in `assets/images/` and were resized/compressed locally for the web.

| File | Used for | Source |
| --- | --- | --- |
| `biryani-plate.jpg` | Hero, favourite card, gallery, OG image | Adda's Zomato listing (customer photo) |
| `biryani-raita.webp` | Gallery | Adda's Yappe listing |
| `interior-brick.webp` | Hero, gallery | Adda's Yappe listing |
| `interior-table.webp` | Gallery | Photo supplied by the restaurant (same room, second angle) |
| `dish-lollipop.webp` | Favourite card, gallery | Adda's magicpin listing |
| `dish-chilli-chicken.webp` | Favourite card, gallery | Adda's magicpin listing |
| `dish-soup.webp` | Favourite card | Adda's magicpin listing |

These are the business's own public listing photos, used here on the business's behalf. If the site goes live, confirm the restaurant is happy for them to be used (and get the original camera files if higher resolution is wanted). Restaurant Guru images with embedded cartoon watermarks and one Yappe photo with a "Shot by Shailesh" watermark were rejected.

Fonts are self-hosted: **Bricolage Grotesque** (variable, latin + latin-ext) for display and **DM Sans** (variable + italic, latin + latin-ext) for body text. QR codes are drawn by the vendored `vendor/qrcode.js` (Kazuhiko Arase's qrcode-generator, MIT).

## Editing the menu

Everything menu-related lives in `script.js` section 1 (`MENU`). Each section is:

```js
{ id: 'biryani', name: 'Biryani', short: 'Biryani', diet: 'nonveg', items: [
  d('chicken-biryani', 'Chicken Biryani', 170, { small: 'Hyderabadi' }),
  // id, display name, price, optional { small, meta, diet }
] }
```

- `diet` on a section applies to all its items; use `'mixed'` and set `diet` per item (see Soup Corner, Dal, Chinese Delights, Tandoor).
- `small` renders next to the name in muted text (portion size, "Hyderabadi", "with egg").
- `meta` renders as a second line (used for the B/L and B portion codes).
- `online: true` adds the "Zomato online menu" tag; `tag` sets the tag text.
- The hero and `<noscript>` copy say "101 dishes" and "101" is hard-coded in the `index.html` text; update those if the printed menu changes. The live result count is computed automatically.
- Changing hours means editing `HOURS` in `script.js` **and** the static hours text in the hero, Visit section and footer in `index.html`.

## SEO

- **Canonical & indexing:** self-referencing canonical to `https://addasambalpur.devance.in/`, `robots` meta with `max-image-preview:large`, `lang="en-IN"` and local geo meta tags.
- **Social cards:** absolute `og:url`, `og:image` (1040×780) with width/height/alt, `og:locale` `en_IN`, `og:site_name`, plus full Twitter `summary_large_image` tags.
- **Structured data (JSON-LD):** `Restaurant` (address, coordinates, hours, cuisines, price range, phone, `sameAs` to Zomato / Swiggy / magicpin / Google Maps), `WebSite`, `WebPage`, a full `Menu` with all 15 sections and 104 dishes with INR prices, and `FAQPage` matching the visible FAQ. No `aggregateRating` is emitted — the Zomato/Swiggy ratings are third-party and the site does not collect its own reviews.
- **Crawlable content:** static FAQ copy, descriptive `alt` text on every photo, one keyword-relevant `h1` (`Adda Sambalpur — Biryani se Coffee Tak`), and a `<noscript>` fallback. The JS-rendered menu is mirrored in the `Menu` JSON-LD so non-JS crawlers still see every dish and price.
- **Files:** `robots.txt` allows everything and points to `sitemap.xml`; the sitemap lists the canonical URL with an image-sitemap extension for the food and interior photos. Both are served with the right MIME type by `server.mjs` and cached by `vercel.json`.

## Accessibility and performance notes

- Skip link, semantic landmarks, real buttons, labelled search and diet toggle (`aria-pressed`), live result count (`role="status"`), visible focus rings, 44 px+ touch targets.
- Search and filters work without reloading; results are announced; empty state offers a reset that also focuses the search field.
- `prefers-reduced-motion` turns off the ticker, badge rotation, smooth scrolling and hover lifts.
- Native `<dialog>` for the share sheet and lightbox: Escape and backdrop click close them, focus returns to the trigger.
- No third-party requests at runtime: fonts, images, QR library and scripts are all local. No tracking, no cookies.
- Sticky menu toolbar is disabled below 860 px (so it does not eat the phone screen); anchors use a live `--toolbar-h` scroll margin so jumped-to dishes never hide under it.

## Verification

A Playwright script (kept outside this folder, in the session temp folder) exercised the built site at 320–1440 px with **47/47 checks passing**, covering: initial render (15 sections, 104 dishes), all real links, live open/closed status, chip jump landing below the sticky toolbar, scroll-spy, favourite jump (clears search + diet, flashes dish), search with aliases, diet filters, combined empty state and reset, Escape-to-clear, share dialog QR/copy/WhatsApp, Escape and backdrop close, lightbox, keyboard focus, deep link `#dish-…`, mobile quick bar at 320–390 px, footer clearance, horizontal-overflow sweep at 11 widths, reduced-motion, and zero console/page/request errors. Screenshots were reviewed at 320, 390, 768 and 1440 px.

## Files

```
adda-sambalpur/
├─ index.html            page markup, icon sprite, copy
├─ styles.css            tokens, layout, components, responsive, reduced motion
├─ script.js             menu data, search/filter, open status, share, lightbox
├─ server.mjs            zero-dependency static server (port 4174)
├─ vercel.json           static hosting headers / caching
├─ package.json          npm start / dev
├─ robots.txt            crawler rules + sitemap reference
├─ sitemap.xml           XML sitemap with image entries
├─ vendor/qrcode.js      qrcode-generator (MIT)
└─ assets/
   ├─ favicon.svg
   ├─ fonts/             Bricolage Grotesque + DM Sans woff2
   └─ images/            6 photos + og.jpg
```
