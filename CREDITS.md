# Credits & Licences

This concept project belongs to the fictional brand **Maison Seghir** (ميزون صغير). It uses temporary, openly licensed media. Replace it with approved assets before any real launch.

---

## 1. Photography

All placeholder photographs were downloaded from **Unsplash** through the Unsplash image CDN and converted to WebP locally.

- **Licence:** [Unsplash License](https://unsplash.com/license) — free for commercial and non-commercial use, no attribution required. Photos may not be sold unmodified, and a competing stock service may not be built from them.
- **Status:** placeholder imagery. These are not photographs of Maison Seghir products, and the brand is fictional — no real store, catalogue or collection is depicted.
- **Attribution note:** photographer names were not captured in the download manifest. Attribution is not required by the licence; if formal credit is wanted, open the source URL and record the photographer shown there.

### Page assets

| Local file | Unsplash image ID / source |
| --- | --- |
| `hero-poster.webp` | [`photo-1782939355626-8df602c595fb`](https://images.unsplash.com/photo-1782939355626-8df602c595fb) |
| `hero-poster-mobile.webp` | same photograph, 9:16 crop |
| `promo-decor.webp` | [`photo-1771577067936-680c2f795e5f`](https://images.unsplash.com/photo-1771577067936-680c2f795e5f) |
| `promo-table.webp` | [`photo-1586718520704-f7f9db04b8c0`](https://images.unsplash.com/photo-1586718520704-f7f9db04b8c0) |
| `promo-kitchen.webp` | [`photo-1560185127-2d06c6d08d3d`](https://images.unsplash.com/photo-1560185127-2d06c6d08d3d) |
| `category-decor.webp` | [`photo-1781032392300-ed3bdf78ef4c`](https://images.unsplash.com/photo-1781032392300-ed3bdf78ef4c) |
| `category-table.webp` | [`photo-1579101403194-24b242aa56e2`](https://images.unsplash.com/photo-1579101403194-24b242aa56e2) |
| `category-kitchen-tools.webp` | [`photo-1777499455349-724b6605d0af`](https://images.unsplash.com/photo-1777499455349-724b6605d0af) |
| `category-appliances.webp` | [`photo-1766431066919-9c11fbb6d3da`](https://images.unsplash.com/photo-1766431066919-9c11fbb6d3da) |
| `category-storage.webp` | [`photo-1774578341766-081a4996a067`](https://images.unsplash.com/photo-1774578341766-081a4996a067) |
| `category-essentials.webp` | [`photo-1731323772647-2adc1d264dd7`](https://images.unsplash.com/photo-1731323772647-2adc1d264dd7) |
| `product-ceramic-set.webp` | [`photo-1551892974-bbb8a5216e07`](https://images.unsplash.com/photo-1551892974-bbb8a5216e07) |
| `product-vase.webp` | [`photo-1613424777445-f93a2a48e285`](https://images.unsplash.com/photo-1613424777445-f93a2a48e285) |
| `product-bowls.webp` | [`photo-1572003414130-d1b4632a0d73`](https://images.unsplash.com/photo-1572003414130-d1b4632a0d73) |
| `product-tray.webp` | [`photo-1643408582028-afd16c629907`](https://images.unsplash.com/photo-1643408582028-afd16c629907) |
| `product-lantern.webp` | [`photo-1786437548087-3ff73341a247`](https://images.unsplash.com/photo-1786437548087-3ff73341a247) |
| `product-wooden.webp` | [`photo-1773609688714-2f6354ae4f3c`](https://images.unsplash.com/photo-1773609688714-2f6354ae4f3c) |
| `product-glasses.webp` | [`photo-1690715455230-d3aafc7bec00`](https://images.unsplash.com/photo-1690715455230-d3aafc7bec00) |
| `product-mug.webp` | [`photo-1600525517253-e7b1fd63d4f3`](https://images.unsplash.com/photo-1600525517253-e7b1fd63d4f3) |
| `about-craft.webp` | [`photo-1595351298020-038700609878`](https://images.unsplash.com/photo-1595351298020-038700609878) |
| `about-detail.webp` | [`photo-1610701596061-2ecf227e85b2`](https://images.unsplash.com/photo-1610701596061-2ecf227e85b2) |
| `editorial-riad.webp` | [`photo-1758621668597-8e2e30bf7039`](https://images.unsplash.com/photo-1758621668597-8e2e30bf7039) |

The exact download, crop and WebP settings are in `scripts/fetch-media.mjs`; rerun with `npm run media -- --force` to reproduce them.

---

## 2. Hero video

`public/media/hero-desktop.mp4` and `hero-mobile.mp4` are **not AI-generated**.

They were assembled locally with **FFmpeg** from five Unsplash stills already credited above:

1. `photo-1782939355626-8df602c595fb`
2. `photo-1631679706909-1844bbd07221`
3. `photo-1597696929736-6d13bed8e6a8`
4. `photo-1586718520704-f7f9db04b8c0`
5. `photo-1748183781742-a2473d27a763`

Technique: slow zoom per still, 0.9 s crossfades, first-frame reprise for a seamless loop, H.264, 30 fps, no audio, `+faststart`. Duration: 12.6 s. The build script is `scripts/fetch-media.mjs` and uses the development-only `ffmpeg-static` package.

No FFmpeg code is shipped to the browser; only the resulting MP4 files are used by the site.

---

## 3. Fonts

Loaded from Google Fonts:

| Font | Use | Licence |
| --- | --- | --- |
| **Cairo** | Arabic headings and body | SIL Open Font License 1.1 |
| **Playfair Display** | Latin editorial/display type | SIL Open Font License 1.1 |
| **Inter** | Latin interface/body text | SIL Open Font License 1.1 |

For production, consider self-hosting the font files to avoid third-party requests and improve privacy/performance.

---

## 4. Icons and libraries

| Asset | Licence | Notes |
| --- | --- | --- |
| **Lucide** (`lucide-react`) | ISC | UI icons |
| **Simple Icons** glyphs | CC0 1.0 | WhatsApp, Instagram and Facebook brand glyphs |
| **React**, **React DOM** | MIT | UI runtime |
| **Vite** | MIT | Build tooling |
| **Oxlint** | MIT | Linting |
| **ffmpeg-static** / **FFmpeg** | Development tool; FFmpeg build is LGPL/GPL depending on configuration | Used only to generate the MP4s, not shipped |

WhatsApp, Instagram and Facebook are trademarks of their respective owners. Their glyphs are used only to identify the corresponding contact channels; this prototype does not imply endorsement.

---

## 5. Brand assets and fictional-brand disclosure

**Maison Seghir** (ميزون صغير) is a fictional portfolio brand created for this concept. It is not a real store, and it is unrelated to any earlier client or declined brand.

- No official logo, photography, product catalogue, prices or contact information exist.
- The current wordmark is a **typographic placeholder**, not a final logo.
- The slogan « بيتٌ صغير، حكايةٌ كبيرة. » is concept copy written for this project.
- All names, category labels and product descriptions are translated demo content.

Replace the placeholder media and contact details with approved assets before publishing. See the **“Editing the content”** and **“Hero video”** sections of `README.md`.
