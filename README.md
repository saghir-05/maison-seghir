# Maison Seghir — Multilingual Concept Storefront

A four-language storefront for **Maison Seghir** (ميزون صغير), a fictional Moroccan home, décor and tableware concept. It is an independent portfolio piece — not a real store, and not a client deliverable.

**Slogan:** « بيتٌ صغير، حكايةٌ كبيرة. » — *Une petite maison, une grande histoire.*

---

## 1. Languages

| Language | URL | Direction | Content |
| --- | --- | --- | --- |
| Arabic (default) | `/ar` | RTL | Full UI + catalogue |
| French | `/fr` | LTR | Full UI + catalogue |
| English | `/en` | LTR | Full UI + catalogue |
| Spanish | `/es` | LTR | Full UI + catalogue |

- `/` redirects to the visitor's saved choice, then their browser language, then Arabic.
- The navbar language selector (desktop) is a compact dropdown that opens on demand; the mobile menu shows the full grid. Both switch locale without leaving the current page or anchor.
- The choice is stored in `localStorage` under `maison-seghir-language`.
- `<html lang>` / `<html dir>`, the document title, description and Open Graph metadata update per locale.
- Arabic uses Cairo; French, English and Spanish use Playfair Display for headings and Inter for body copy.

The interface is fully translated. Catalogue names, descriptions, category labels and image alt text live in localised `{ ar, fr, en, es }` objects so the same shape can come from a future API.

---

## 2. Demo content notice

> **This is a concept project for a fictional brand.**
> No official logo, real store, contact details, product catalogue, prices or photography are represented. Images are licensed Unsplash placeholders; the hero video was assembled locally with FFmpeg from those stills. The interface labels demo content in every language and never invents prices, reviews, stock, discounts, awards or business history.

Contact fields are intentionally empty. The WhatsApp and social actions show an explanatory toast until real data exists. Search filters the local demo catalogue and links to category and product pages; it is not a live backend search.

---

## 3. What is included

- Cinematic hero with a locally assembled looping video, poster fallback and reduced-motion support.
- Transparent-to-ivory navbar with active-section tracking and a language selector.
- Auto-advancing promotional carousel (6.5 s) with arrows, pagination, hover/focus pause and reduced-motion behaviour.
- Six localised category blocks linked to category pages.
- Horizontally scrollable product rail with keyboard/pointer controls, edge-disabled arrows and API-ready demo data; each card links to its product page.
- Localised category pages with product grids, counted collection headers, empty-collection states and links to other collections.
- Localised product detail pages with a two-image gallery, materials, pending dimensions, a generic care note, related products and demo CTAs.
- Breadcrumbs on detail pages, canonical and hreflang alternates, and per-page Open Graph/Twitter metadata.
- Local demo search across products and categories, with results linked to detail pages.
- Brand introduction with layered imagery.
- Editorial quote band and contact CTA.
- Footer with contact/social placeholders that become real links once configured.
- Floating WhatsApp button and accessible toast feedback for prototype-only actions.
- Search and mobile-navigation dialogs built on the native `<dialog>` element.
- Locale-aware 404 page.
- Responsive layouts tested at **375 / 768 / 1440 px** in all four languages, with no horizontal overflow.

---

## 4. Run it locally

### Requirements

- **Node.js 20.19+ or 22.12+** (developed on Node 22.20.0).
- Windows, macOS or Linux.
- Internet access on first load for Google Fonts.

```powershell
npm install
npm run dev
```

Open the URL printed by Vite, usually **http://localhost:5173/**.

### Production build

```powershell
npm run build      # outputs dist/
npm run preview    # serves the production build locally
npm run lint       # oxlint
```

### Regenerate placeholder media (optional)

```powershell
npm run media            # skips files that already exist
npm run media -- --force # re-downloads and re-encodes everything
```

This downloads the Unsplash stills and rebuilds both hero videos with `ffmpeg-static`. It needs network access and is not part of the normal build.

---

## 5. Project structure

```text
<project-folder>
├─ index.html                  early locale/direction script, fonts, fallback meta
├─ public/
│  ├─ favicon.svg              MS monogram
│  ├─ images/                  22 optimized WebP placeholders
│  └─ media/                   hero videos (desktop + mobile)
├─ scripts/
│  └─ fetch-media.mjs          Unsplash download + FFmpeg hero-video pipeline
└─ src/
   ├─ main.jsx                 React root, Router, i18n bootstrap, toasts
   ├─ App.jsx                  locale-prefixed routes + root redirect
   ├─ layouts/
   │  └─ SiteLayout.jsx        navbar, main outlet, footer, WhatsApp, scroll manager
   ├─ pages/
   │  ├─ HomePage.jsx          homepage section order
   │  ├─ CategoryPage.jsx      collection hero, grid and empty state
   │  ├─ ProductPage.jsx       gallery, details and related pieces
   │  └─ NotFoundPage.jsx      localised 404
   ├─ i18n/
   │  ├─ languages.js          locale metadata, direction, detection, persistence
   │  ├─ index.js              i18next resources
   │  └─ locales/              ar.js, fr.js, en.js, es.js
   ├─ data/
   │  ├─ site.js               brand, nav, contact config, WhatsApp helper
   │  ├─ categories.js         six localised categories + category lookup
   │  ├─ products.js           eight demo products + locale-aware price formatter
   │  └─ promotions.js         three localised banners
   ├─ hooks/                   scroll, reveal, active section, locale sync, direction
   ├─ utils/localized.js       safe picker for { ar, fr, en, es } fields
   └─ components/              one JSX + CSS file per UI piece
```

### Routes

```text
/            → redirect to saved / browser language / /ar
/ar          → Arabic homepage (RTL)
/fr          → French homepage
/en          → English homepage
/es          → Spanish homepage
/:lang/category/:slug → localised category page
/:lang/product/:slug  → localised product detail page
/:lang/*     → locale-aware 404
```

### Page order

`Navbar → Hero → Promo carousel → Categories → Products → Brand introduction → Quote → Contact CTA → Footer`

---

## 6. How the i18n layer works

- **UI strings** are nested keys in `src/i18n/locales/*.js` and read with `useTranslation()`.
- **Catalogue content** uses `{ ar, fr, en, es }` objects and is read with `useLocalized()` (`src/utils/localized.js`).
- **Direction-aware arrows** use `DirectionalArrow` / `useDirection()`: forward points left in Arabic and right in Latin locales.
- **Metadata** is synchronised by `useLocaleSync` (title, description, `og:locale`, canonical, hreflang and `<html lang/dir>`); routed pages register their own title and description through `usePageMeta`.
- **Routing** uses `react-router-dom`: every page lives under `/:lang`, and the language switcher preserves the current path and hash.

### Add another language

1. Copy `src/i18n/locales/fr.js` to the new locale and translate every value.
2. Import it in `src/i18n/index.js` and add it to the `resources` map.
3. Add an entry to `LANGUAGES` in `src/i18n/languages.js` (`label`, `short`, `dir`, `ogLocale`).
4. Add the new language to `whatsappMessages` in `src/data/site.js`.
5. Translate the `{ ar, fr, en, es }` objects in `src/data/`.

Routing, the switcher and persistence pick the locale up from `SUPPORTED_LANGUAGES` automatically.

---

## 7. Editing the content

### Brand, contact and navigation — `src/data/site.js`

| Field | What to enter |
| --- | --- |
| `brand.logoUrl` | Path to a final logo, e.g. `/images/logo.svg`. Leave `null` to keep the typographic wordmark. |
| `contact.whatsapp` | Full international number, **digits only** (Morocco: `212612345678`). |
| `contact.phone` | Display number; the footer turns it into a `tel:` link. |
| `contact.email` | Turns into a `mailto:` link. |
| `contact.address` | Displayed as text only. |
| `contact.instagram`, `contact.facebook` | Full profile URLs. Footer buttons become real links automatically. |
| `whatsappMessages` | Pre-filled WhatsApp message per language. |

While a field is empty, the UI shows a translated “coming soon” state or an explanatory toast. No fake number, address or profile is used anywhere.

### Categories — `src/data/categories.js`

Each object has `id`, `slug`, localised `name`, localised `latin` (decorative label), localised `description`, `image`, localised `alt` and `href`. Category cards, promotion CTAs and footer links point to `/:lang/category/:slug`; categories with no products render a designed “collection in preparation” state instead of invented products.

### Products — `src/data/products.js`

```js
{
  id: "ceramic-set",
  slug: "ceramic-set",
  name: { ar: "…", fr: "…", en: "…", es: "…" },
  description: { ar: "…", fr: "…", en: "…", es: "…" },
  materials: { ar: "…", fr: "…", en: "…", es: "…" },
  categoryId: "tableware",
  image: "/images/product-ceramic-set.webp",
  alt: { ar: "…", fr: "…", en: "…", es: "…" },
  price: null,       // set a number once verified
  currency: "MAD",
  isDemo: true
}
```

- `price: null` renders the translated “price on request” label.
- Numeric prices are formatted with `Intl.NumberFormat` per locale (`ar-MA`, `fr-MA`, `en-MA`, `es-ES`).
- Product detail pages show the product image plus its category image, materials, a pending-dimensions state and a generic care note. No stock, reviews or discounts are invented.
- The section is explicitly labelled as demo content in each language.
- `ProductCarousel`, `ProductCard`, `CategoryCard`, `CategorySection` and `PromoCarousel` accept data through props so a future API response can be passed in without rewriting the components.

### Promotions — `src/data/promotions.js`

Generic, non-commercial copy only. No discount percentage, deadline or stock claim exists.

---

## 8. Hero video — what it is

**The hero video was not generated by AI.**

It is an original **12.6-second silent loop assembled locally with FFmpeg** from five free Unsplash photographs. Each still gets a slow zoom, stills crossfade, and the first frame is reprised at the end for a seamless loop.

- Desktop: `public/media/hero-desktop.mp4` — 1920×1080, H.264, 30 fps, ~3.66 MB.
- Mobile: `public/media/hero-mobile.mp4` — 1080×1920, H.264, 30 fps, ~2.84 MB.
- Posters: `public/images/hero-poster.webp`, `hero-poster-mobile.webp`.

The component handles autoplay, mute, loop, poster fallback, pause when off-screen or when the tab is hidden, and a poster-only view under `prefers-reduced-motion`.

### Replace it with real footage

1. Keep the filenames and dimensions, or edit the four constants at the top of `src/components/HeroVideo.jsx`.
2. Export a muted, seamless loop, ideally under 4–5 MB:

```bash
ffmpeg -i input.mp4 -an -vf "scale=1920:1080" -c:v libx264 -preset slow -crf 23 \
  -profile:v high -pix_fmt yuv420p -movflags +faststart public/media/hero-desktop.mp4
```

3. Provide a 9:16 mobile crop and matching WebP posters.
4. Test autoplay, mute, loop seam, reduced-motion poster and slow mobile connections.

---

## 9. Design system

| Token | Value | Use |
| --- | --- | --- |
| `--ivory` | `#FAF8F3` | Page background |
| `--beige` | `#E9DFD0` | Warm sections, borders, muted text on dark |
| `--gold` | `#B58B35` | Accents, rules, icons |
| `--gold-deep` | `#7D5B1C` | Gold text on light backgrounds (contrast-safe) |
| `--charcoal` | `#292722` | Primary text, dark surfaces |
| `--white` | `#FFFFFF` | Cards, highlights |

- **Arabic:** Cairo (headings and body).
- **Latin display:** Playfair Display for editorial headings.
- **Latin body:** Inter for interface and body text.
- **Direction:** logical CSS properties (`margin-inline`, `inset-inline`, `padding-block`) plus explicit `html[dir="ltr"]` overrides for directional gradients and hover transforms.
- **Breakpoints:** 1080, 1000, 920, 767, 720, 640, 520 and 380 px. Primary QA widths are 375, 768 and 1440.
- **Motion:** IntersectionObserver reveals, restrained hovers, carousel transitions; reduced under `prefers-reduced-motion`.

Shared tokens and utilities live in `src/index.css`; each component owns its CSS beside it.

---

## 10. Accessibility and performance

- Semantic landmarks, one `<h1>` per page, skip link, visible `:focus-visible` styles.
- Native modal dialogs with explicit Tab trapping, Escape close, initial focus and body scroll lock.
- Keyboard-operable carousel and product rail; controls disable at the edges.
- Carousel pauses on hover/focus; `aria-live` toast announcements.
- Decorative video is `aria-hidden`, muted and paused off-screen.
- Localised `alt` text for every meaningful image.
- axe-core: 0 violations across the homepage, category pages, product pages, 404 page, search dialog and mobile menu in all four locales at 1440, 768 and 375 px, measured after entrance transitions settle.
- No horizontal overflow at tested widths; no application console errors. Google Fonts still require network access on first load.
- 404 routes are marked `noindex, follow` while valid pages publish canonical and hreflang alternates.
- Native lazy loading below the fold; the product rail switches off-screen cards to eager once nearby.
- WebP imagery, compressed MP4s, poster preload, font preconnect and `fetchPriority="high"` on the hero poster.
- `npm run build` and `npm run lint` pass cleanly.

---

## 11. Deployment note

This is a single-page app with locale-prefixed routes. Configure the host to fall back to `index.html` for unknown paths, otherwise a direct visit to `/fr` or `/es` will 404.

- **Netlify:** add `/* /index.html 200` to `_redirects` or a SPA fallback in `netlify.toml`.
- **Vercel:** a catch-all rewrite to `/index.html`.
- **Nginx:** `try_files $uri $uri/ /index.html;`.
- **Apache:** a `.htaccess` rewrite to `index.html`.
- `npm run preview` already serves the built SPA locally.
- The fallback returns the app shell with an HTTP 200, then the client renders the localised 404 with `noindex, follow`. Add host-level rules for unknown paths if strict 404 status codes are required.

---

## 12. Path to Laravel + MySQL

The frontend is intentionally backend-free but shaped for an API:

- Content lives in plain arrays that mirror API payloads.
- Components accept data through props.
- Localised fields already use the `{ ar, fr, en, es }` shape.
- Contact details and WhatsApp deep links are centralised in `site.js`.
- No component depends on a CMS-specific field.

Suggested Laravel resources: `Product`, `Category`, `Promotion`, `SiteSetting`, `ContactMessage`. Keep `price` nullable so “price on request” remains a valid state.

---

## 13. What is deliberately missing

- Official logo, real photography, product catalogue, prices and verified contact/social details.
- Cart, checkout and customer accounts.
- Backend-driven search, database-driven catalogue and CMS editing (the current search is local demo search only).
- Backend, database, admin dashboard, analytics, cookie banner.
- Legal pages (privacy, terms, returns) and shipping information.
- Reviews, ratings, stock badges, countdowns, awards or business history — intentionally not invented.

Unconfigured WhatsApp/social/contact actions and the product request CTA show a clear toast instead of navigating to a dead page.

---

## 14. Suggested next milestones

1. Review the full multilingual storefront direction and content hierarchy.
2. Replace the wordmark with a final logo and supply real photography/video.
3. Prepare deployment for the static frontend.
4. Laravel API + MySQL, then replace local demo data and connect search, catalogue and contact forms.
5. Cart/checkout only if online sales are confirmed.
6. Final SEO, analytics, legal pages and ongoing content operations.

See **CREDITS.md** for photography, font and library licensing.
