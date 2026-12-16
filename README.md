# Maison Seghir — Multilingual Concept Storefront

A four-language storefront for **Maison Seghir** (ميزون صغير), a fictional Moroccan home, décor and tableware concept. It is an independent portfolio project (not a real store, not a client deliverable).

The project now includes:
- a **React/Vite frontend** (multilingual storefront)
- a **Laravel API + Admin panel** (local backend)
- **SQLite** for local development (no XAMPP / no MySQL server required)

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
- The language selector switches locale without leaving the current page or anchor.
- The choice is stored in `localStorage` under `maison-seghir-language`.
- `<html lang>` / `<html dir>`, page metadata, canonical links and hreflang alternates update per locale/page.

---

## 2. Demo content notice

> **This is a concept project for a fictional brand.**
> No official logo, real store, contact details, real catalogue, prices or photography are represented. Images are licensed Unsplash placeholders; the hero video was assembled locally with FFmpeg. The interface never invents prices, reviews, stock, discounts, awards or business history.

- Product prices are `null` by default and shown as **“price on request”**.
- Contact/social actions show a clear demo state until real data exists.
- Search is a local/API-backed catalogue search (not a paid external search service).

---

## 3. What is included

### Frontend (React)
- Cinematic hero with local looping video, poster fallback and reduced-motion support.
- Transparent-to-ivory navbar with active-section tracking and language selector.
- Auto-advancing promotional carousel (pause on hover/focus, reduced-motion aware).
- Six localised category blocks linked to category pages.
- Product carousel and product cards linked to detail pages.
- Localised category pages, product detail pages, breadcrumbs, and related products.
- Localised search dialog, mobile navigation dialog, and locale-aware 404 page.
- Responsive layouts tested at **375 / 768 / 1440 px**.
- Accessibility checks with axe-core: **0 violations** in the tested matrix.

### Backend (Laravel)
- Laravel 12 API for categories/products/search.
- SQLite database (easy local setup).
- Catalog models/migrations/seeders (6 categories, 8 demo products).
- Admin panel (login + CRUD categories/products).
- API resources shaped for the frontend (`name/description/alt/materials` as `{ar,fr,en,es}`).

---

## 4. Screenshots

### Storefront

#### Home
![Home](docs/screenshots/home-fr.png)

#### Category — Décor
![Category décor](docs/screenshots/category-fr.png)

#### Category — Art de la table
![Category tableware](docs/screenshots/category-tableware-fr.png)

#### Category — Ustensiles de cuisine
![Category kitchen tools](docs/screenshots/category-kitchen-tools-fr.png)

#### Category — Électroménagers
![Category appliances](docs/screenshots/category-appliances-fr.png)

#### Category — Rangement
![Category storage](docs/screenshots/category-storage-fr.png)

#### Category — Essentiels du quotidien
![Category essentials](docs/screenshots/category-essentials-fr.png)

#### Product — Vase
![Product vase](docs/screenshots/product-vase-fr.png)

#### Product — Ceramic set
![Product ceramic set](docs/screenshots/product-ceramic-set-fr.png)

#### 404 page
![404 page](docs/screenshots/not-found-fr.png)

### Admin

#### Login
![Admin login](docs/screenshots/admin-login.png)

#### Dashboard
![Admin dashboard](docs/screenshots/admin-dashboard.png)

#### Categories list
![Admin categories](docs/screenshots/admin-categories.png)

#### Category form
![Admin category form](docs/screenshots/admin-category-form.png)

#### Products list
![Admin products](docs/screenshots/admin-products.png)

#### Product form
![Admin product form](docs/screenshots/admin-product-form.png)

---

## 5. Run it locally

### Requirements
- **Node.js 20.19+ or 22.12+**
- **PHP 8.2+** (tested with PHP 8.4)
- **Composer**
- Windows, macOS or Linux

### 1) Frontend

```powershell
npm install
npm run dev
```

Frontend URL (usually): **http://127.0.0.1:5173/ar**

### 2) Backend (Laravel + SQLite)

```powershell
cd backend
composer install
Copy-Item .env.example .env
php artisan key:generate
php artisan migrate --seed
php artisan serve --host=127.0.0.1 --port=8000
```

Backend URL: **http://127.0.0.1:8000**

> The backend is configured for SQLite by default (`DB_CONNECTION=sqlite`). No XAMPP/MySQL server is needed for local development.

### 3) Admin panel

- URL: **http://127.0.0.1:8000/admin/login**
- Email: `admin@maisonseghir.local`
- Password: `password`

Local demo credentials only.

---

## 6. Useful commands

### Frontend
```powershell
npm run build
npm run preview
npm run lint
npm run media            # optional: rebuild placeholder media
```

### Backend
```powershell
cd backend
php artisan test --testsuite=Feature
php artisan route:list --path=api
php artisan route:list --path=admin
```

---

## 7. Project structure

```text
<project-folder>
├─ src/                        React frontend
│  ├─ components/              UI components
│  ├─ pages/                   Home / Category / Product / 404
│  ├─ data/                    Local demo fallback data
│  ├─ services/catalog.js      API calls + local fallback
│  ├─ i18n/                    ar/fr/en/es UI strings
│  └─ hooks/, utils/, layouts/
├─ public/                     Images, video, favicon
├─ scripts/                    Media generation script
├─ backend/                    Laravel backend
│  ├─ app/Http/Controllers/Api      Catalog/search API
│  ├─ app/Http/Controllers/Admin    Admin panel controllers
│  ├─ app/Http/Resources/Api        API JSON resources
│  ├─ app/Models/                   Category/Product/User
│  ├─ database/migrations/          Tables (users/categories/products...)
│  ├─ database/seeders/             Demo catalog + admin user
│  ├─ resources/views/admin/        Admin Blade views
│  ├─ routes/api.php                /api/v1 endpoints
│  └─ routes/web.php                Admin routes
└─ docs/screenshots/           Local screenshots (not required)
```

---

## 8. API endpoints

Base URL: `http://127.0.0.1:8000/api/v1`

- `GET /categories` — list active categories
- `GET /categories/{slug}` — category detail + products
- `GET /products` — list active products
- `GET /products?category={slug}` — products by category
- `GET /products/{slug}` — product detail
- `GET /search?q=...` — search categories/products

The frontend tries the API first and falls back to local demo data if the API is unavailable.

---

## 9. Admin panel

The admin panel is a simple local CRUD interface:

- Login/logout
- Dashboard stats
- Categories CRUD
- Products CRUD
- Multilingual fields (AR/FR/EN/ES)
- Price can be empty (`price on request`)
- Demo/active flags

Current limitation: images are managed by **image path** (no upload yet).

---

## 10. How the i18n layer works

- **UI strings** are in `src/i18n/locales/*.js` and read with `useTranslation()`.
- **Catalogue content** uses `{ ar, fr, en, es }` objects.
- **Direction-aware UI** uses `useDirection()` / logical CSS properties.
- **Metadata** is synchronized per locale/page (title, description, OG, canonical, hreflang).
- **Routing** uses locale-prefixed routes: `/:lang/...`

---

## 11. Design & accessibility

- Palette: ivory / beige / gold / charcoal.
- Arabic font: Cairo. Latin fonts: Playfair Display + Inter.
- Semantic landmarks, visible focus styles, keyboard-friendly dialogs/carousels.
- Native `<dialog>` used for search and mobile menu.
- Reduced-motion support for video/animations.
- Images use local WebP assets; hero media is local and compressed.

---

## 12. Notes / current limitations

- No real business data (no real prices/stock/contact/social/history).
- No image upload in Admin (image path only).
- No public deployment configured (project stays on GitHub for now).
- No cart/checkout/payments.
- No automatic translation API (multilingual content is managed manually/reviewed).
- Auth is basic local admin auth (good for demo/dev, not production-hardened).

---

## 13. Next possible improvements

- Add image upload in Admin.
- Add Admin role/permissions hardening.
- Add deployment (frontend + backend) when needed.
- Add analytics/legal pages only when real business data exists.
- Replace demo content with real verified brand content.

---

## Credits

See **CREDITS.md** for photography, font and library licensing.
