# Darna Concept — Homepage Prototype

Arabic-first, RTL homepage for **Darna Concept** (دارنا كونسبت), a Moroccan home, décor, tableware and lifestyle store. Built with **React + Vite + JavaScript**, modern CSS and Lucide icons.

This is **milestone 1: the homepage only**. There is no backend, database, admin panel, cart or checkout yet.

> **Demo content notice**
> No official logo, contact details, product catalogue, prices or photography were supplied. Everything visual is a placeholder to validate the design direction. The UI labels demo content in Arabic and never invents prices, reviews, discounts, stock, awards or business history.

---

## 1. What is included

- Cinematic hero with a generated looping video, poster fallback, overlay, primary/secondary CTAs and reduced-motion support.
- Navbar that is transparent over the hero and becomes ivory on scroll, with active-section tracking.
- Search dialog and mobile navigation built on the native `<dialog>` element (focus trap, Escape, backdrop).
- Auto-advancing promotional carousel (6.5 s) with arrows, pagination, hover/focus pause and reduced-motion behaviour.
- Six category blocks.
- Horizontally scrollable product rail with keyboard/pointer controls, edge-disabled arrows and API-ready demo data.
- Brand introduction with layered imagery.
- Editorial quote band and contact CTA.
- Footer with contact/social placeholders that automatically become real links once configured.
- Floating WhatsApp button, accessible toast feedback for prototype-only actions.
- Responsive layouts verified at **375 / 768 / 1440 px**, RTL throughout, no horizontal page overflow.

---

## 2. Run it locally

### Requirements

- **Node.js 20.19+ or 22.12+** (developed on Node **22.20.0**, npm **11.7.0**).
- Windows, macOS or Linux. The commands below use PowerShell.
- Internet access on first load for Google Fonts.

### Terminal

```powershell
cd D:\darna_concept
npm install
npm run dev
```

Open the URL printed by Vite, usually **http://localhost:5173/**.

### VS Code

1. **File → Open Folder…** and choose `D:\darna_concept`.
2. Open the integrated terminal: **Ctrl + `**.
3. Run `npm install` once, then `npm run dev`.
4. Edit files under `src/` — Vite hot-reloads the page.
5. No VS Code extension is required. Optional: install the **Oxc** extension for inline lint feedback.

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

This downloads the Unsplash stills and rebuilds both hero videos with the bundled `ffmpeg-static`. It needs network access and is **not** part of the normal build.

---

## 3. Project structure

```text
D:\darna_concept
├─ index.html                  RTL document, fonts, SEO meta, poster preload
├─ package.json                scripts + dependencies
├─ scripts/
│  └─ fetch-media.mjs          Unsplash download + FFmpeg hero-video pipeline
├─ public/
│  ├─ favicon.svg
│  ├─ images/                  21 optimized WebP placeholders
│  └─ media/
│     ├─ hero-desktop.mp4      1920×1080, 12.6 s, ~3.7 MB
│     └─ hero-mobile.mp4       1080×1920, 12.6 s, ~2.9 MB
└─ src/
   ├─ main.jsx                 React root + providers
   ├─ App.jsx                  homepage section order
   ├─ index.css                design tokens, base styles, shared utilities
   ├─ data/
   │  ├─ site.js               brand, nav, contact config, WhatsApp helper
   │  ├─ categories.js         six category objects
   │  ├─ products.js           eight demo products + price formatter
   │  └─ promotions.js         three promotional banners
   ├─ hooks/                   scroll, active section, media query, reveal, reduced motion
   └─ components/              one JSX + one CSS file per section/UI piece
```

### Page order (`src/App.jsx`)

`Navbar → Hero → Promo carousel → Categories → Products → Brand introduction → Quote → Contact CTA → Footer`

---

## 4. Editing the content

### Brand, contact and navigation — `src/data/site.js`

| Field | What to enter |
| --- | --- |
| `brand.logoUrl` | Path to the official logo, e.g. `/images/logo.svg`. Leave `null` to keep the typographic placeholder wordmark. |
| `contact.whatsapp` | Full international number, **digits only** (Morocco: `212612345678`). |
| `contact.phone` | Display number; the footer turns it into a `tel:` link. |
| `contact.email` | Turns into a `mailto:` link. |
| `contact.address` | Displayed as text only. |
| `contact.instagram`, `contact.facebook` | Full profile URLs. The footer buttons become real links automatically. |
| `whatsappMessage` | Pre-filled Arabic message used in `wa.me` links. |

While a field is empty, the interface shows a discreet **«سيُضاف قريباً» / «سيُحدّد قريباً»** state or an explanatory toast. No fake number, address or profile is used anywhere.

### Categories — `src/data/categories.js`

Each object has `id`, `name`, `latin`, `image`, `alt` and `href`. Replace the name, image and link when the official taxonomy is approved. All six currently point to `#products` because category pages do not exist yet.

### Products — `src/data/products.js`

```js
{
  id: "ceramic-set",
  name: "طقم أطباق وأكواب سيراميك",
  category: "فنون المائدة",
  image: "/images/product-ceramic-set.webp",
  alt: "وصف الصورة",
  price: null,          // set a number when verified
  currency: "MAD",
  isDemo: true
}
```

- `price: null` renders **«السعر عند الاستفسار»**.
- A numeric price is formatted with `Intl.NumberFormat("ar-MA", { style: "currency", currency: "MAD" })`.
- The section is explicitly labelled **«أسماء وصور تجريبية»**.
- `ProductCarousel`, `CategorySection` and `PromoCarousel` accept an optional prop (`items` / `slides`) so a future Laravel response can be passed in without rewriting the components.

### Promotions — `src/data/promotions.js`

Generic, non-commercial copy only. No discount percentage, deadline or stock claim is present. Add real campaign content only when the owner approves it.

---

## 5. Hero video — what it is and how to replace it

### Honest status

**The hero video was not generated by AI.** No AI video generator was available in this environment.

It is an **original 12.6-second cinematic loop assembled locally with FFmpeg** from five free Unsplash photographs. Each still gets a slow zoom, stills crossfade into each other, and the first frame is reprised at the end so the loop is seamless. It contains **no audio**.

- Desktop: `public/media/hero-desktop.mp4` — 1920×1080, H.264 High, 30 fps, ~3.7 MB.
- Mobile: `public/media/hero-mobile.mp4` — 1080×1920, H.264 High, 30 fps, ~2.9 MB.
- Posters: `public/images/hero-poster.webp`, `hero-poster-mobile.webp`.

This is a **temporary stand-in** until real footage of the store or products is available.

### Replacing it with real footage

1. Keep the same filenames and dimensions to avoid code changes, or edit the four constants at the top of `src/components/HeroVideo.jsx`.
2. Export a muted, seamless loop. Recommended encoding:

```bash
ffmpeg -i input.mp4 -an -vf "scale=1920:1080" -c:v libx264 -preset slow -crf 23 \
  -profile:v high -pix_fmt yuv420p -movflags +faststart public/media/hero-desktop.mp4
```

3. Keep the file under roughly 4–5 MB for mobile-friendliness, and provide a 9:16 mobile crop.
4. Export a poster frame as WebP, replacing `hero-poster.webp` / `hero-poster-mobile.webp`.
5. Test: autoplay, mute, loop seam, reduced-motion poster, and slow mobile connections.

The component already handles `autoPlay`, `muted`, `loop`, `playsInline`, `object-fit: cover`, poster fallback, pause when off-screen or when the tab is hidden, and a poster-only view under `prefers-reduced-motion`.

### If you want a true AI-generated video

Use a video tool (Runway, Kling, Sora, Veo, etc.) with a prompt such as:

> Slow cinematic dolly through a sunlit Moroccan home. Ivory walls, warm beige textiles, brass details, handmade ceramic tableware, soft lace shadows, a few dried palm leaves. Understated luxury, editorial interior photography mood, warm natural light, calm and airy. No people, no text, no logos, no fast movement. 10–12 second seamless loop, 16:9, 24–30 fps, muted. Also produce a 9:16 crop for mobile.

Then follow the replacement steps above. Keep the disclosure honest in project notes until the real or AI footage is approved.

---

## 6. Design system

| Token | Value | Use |
| --- | --- | --- |
| `--ivory` | `#FAF8F3` | Page background |
| `--beige` | `#E9DFD0` | Warm sections, borders, muted text on dark |
| `--gold` | `#B58B35` | Accents, rules, icons |
| `--gold-deep` | `#86631F` | Gold text on light backgrounds (contrast-safe) |
| `--charcoal` | `#292722` | Primary text, dark surfaces |
| `--white` | `#FFFFFF` | Cards, highlights |

- **Arabic:** Cairo (headings and body).
- **Latin display:** Playfair Display for the brand wordmark and editorial headings.
- **Latin body:** Inter for small labels and interface text.
- **RTL:** `dir="rtl"` and `lang="ar"` on `<html>`; logical CSS properties (`margin-inline`, `inset-inline`, `padding-block`) used throughout. Latin strings are explicitly `dir="ltr"` where needed.
- **Breakpoints:** content widths and layout adapt around 1080 px, 900 px, 767 px, 720 px and 640 px. Primary QA widths are 375, 768 and 1440.
- **Motion:** IntersectionObserver reveals, restrained hovers, carousel transitions. All important motion is disabled or reduced under `prefers-reduced-motion`.

Shared styles and tokens live in `src/index.css`; each component owns its CSS beside it.

---

## 7. Accessibility and performance

Implemented and verified:

- Semantic landmarks, one `<h1>`, skip link, visible `:focus-visible` styles.
- Native modal dialogs with explicit Tab trapping, Escape close, initial focus and body scroll lock.
- Keyboard-operable carousel and product rail; arrows disable at the edges.
- Carousel pauses on hover/focus; `aria-live` toast announcements.
- Video is muted, decorative (`aria-hidden`), paused off-screen and replaced by a poster under reduced motion.
- Descriptive Arabic `alt` text for every meaningful image.
- **axe-core:** 0 violations at 1440, 768 and 375 px (WCAG 2.1 A/AA + best-practice rules).
- No horizontal overflow at any tested width; no console or page errors.
- Native lazy loading for below-the-fold images; the horizontal product rail switches off-screen cards to eager loading once the section approaches the viewport.
- WebP imagery, compressed MP4s, poster preload, font preconnect, `fetchPriority="high"` on the hero poster.
- `npm run build` and `npm run lint` pass cleanly.

---

## 8. Path to Laravel + MySQL

The frontend is intentionally backend-free, but shaped for it:

- Content lives in plain arrays that mirror API payloads.
- `ProductCarousel`, `CategorySection` and `PromoCarousel` accept data through props.
- Contact details and the WhatsApp deep link are centralised in `site.js`.
- No component depends on a CMS-specific field.

A later integration can look like:

```jsx
const [products, setProducts] = useState([]);

useEffect(() => {
  fetch("/api/products")
    .then((response) => response.json())
    .then(setProducts)
    .catch(() => setProducts([]));
}, []);

<ProductCarousel items={products} />
```

Suggested Laravel resources: `Product`, `Category`, `Promotion`, `SiteSetting`, `ContactMessage`. Keep `price` nullable in the schema so “price on request” remains a valid state.

---

## 9. What is deliberately missing

- Official logo, photography, product catalogue, prices and verified contact/social details.
- Category pages, product detail pages, cart, checkout, customer accounts.
- Real search (the dialog explains it is a prototype).
- Backend, database, admin dashboard, CMS, analytics, cookie banner.
- Legal pages (privacy, terms, returns) and shipping information.
- Reviews, ratings, stock badges, countdowns, awards or business history — intentionally not invented.

Search, product CTAs and unconfigured WhatsApp/social/contact actions show a clear toast instead of navigating to a dead page.

---

## 10. Suggested next milestones

1. Owner review of this homepage direction and content hierarchy.
2. Supply the official logo, real photos/video, contact details, social URLs and approved product catalogue.
3. Build category and product detail pages with real data and prices.
4. Laravel API + MySQL, then connect search, catalogue and contact forms.
5. Cart/checkout only if the business confirms online sales.
6. Final SEO, analytics, legal pages and deployment.

See **CREDITS.md** for photography, font and library licensing.
