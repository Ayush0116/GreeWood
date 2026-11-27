# Greenwood Kitchen — Premium Modular Furniture & Interiors Website

A complete, production-ready, multi-page website built for **Greenwood Kitchen**, a real premium modular furniture and home-interior brand and manufacturer in India.

---

## 1. Tech Stack & Architecture

- **Core:** React 19 + Vite 8 + JavaScript (JSX)
- **Routing:** `react-router-dom` v7 (`BrowserRouter`)
- **Styling:** Plain CSS with BEM-style scoped selectors, custom CSS design tokens (`src/styles/global.css`), fluid `clamp()` typography, and responsive media queries.
- **Dependencies:** Strictly zero forbidden animation or UI libraries. All reveals, letter animations, and lightboxes are built with native browser APIs (`IntersectionObserver`, CSS keyframes, `sessionStorage`, `pointer/touch events`).
- **Typography:** *Cormorant Garamond* (headings) + *Plus Jakarta Sans* (body/UI) loaded with `preconnect` in `index.html`.
- **Theme:** Warm light aesthetic (`--color-warm-white: #FAF8F3`, `--color-ivory: #F5F0E6`, `--color-forest: #3E5A45`, `--color-wood: #966941`). No dark theme, no neon, no cheap gradients.

---

## 2. Getting Started (Installation & Run)

### Prerequisites
- Node.js (v18+)
- npm

### Installation
```bash
npm install
```

### Development Server
```bash
npm run dev
```
Open `http://localhost:5173` in your browser.

### Production Build
```bash
npm run build
```
The output is written to `dist/`.

### Preview Production Build
```bash
npm run preview
```

---

## 3. Production SPA Fallback (Direct URL Support)

Because this is a Single Page Application (SPA) driven by React Router, direct URL access or browser refresh on deep routes (e.g. `/services/modular-kitchen`, `/contact`) requires the host server to route all requests back to `index.html`.

This repository includes pre-configured rewrite definitions for popular hosting providers:
- **Netlify / Cloudflare Pages:** `public/_redirects` contains `/* /index.html 200`.
- **Vercel:** `vercel.json` contains rewrites targeting `/index.html`.
- **Apache / Nginx / Node:** Ensure that non-file requests are rewritten to `index.html`.

---

## 4. Enquiry Form Integration (`VITE_FORM_ENDPOINT`)

The enquiry form on `/contact` is built with truthful submission behaviour:

### Connecting an External Form Service
1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
2. Set your production endpoint in `.env`:
   ```env
   VITE_FORM_ENDPOINT=https://formspree.io/f/your_form_id
   ```
3. Restart the dev server or re-run `npm run build`.

### When `VITE_FORM_ENDPOINT` is NOT Configured
The form **never fakes a successful submission**. Instead, it presents an honest, transparent notice to the user:
> *"Online enquiries aren't connected yet. Please call us directly on +91 93017 45557 or email support@greenwoodkitchen.in — or send your pre-filled enquiry via email using the button below."*

A **"Send via your email app"** button immediately opens `mailto:support@greenwoodkitchen.in` with the user's name, phone, chosen service, and message pre-encoded into the subject and body.

---

## 5. Adding Real Completed Greenwood Kitchen Project Photography

All currently sourced photography consists of real, professionally shot royalty-free interior architectural photos (logged in `src/assets/images/CREDITS.md`) and tagged with `isCompanyProject: false`.

To add official completed project photos as installations finish:
1. Place the optimized WebP photo into `src/assets/images/projects/` (e.g. `project-bilaspur-villa-kitchen.webp`).
2. Register the image import in `src/assets/images/index.js`.
3. Open `src/data/projects.js` and add an entry with:
   ```javascript
   {
     id: 'proj-new',
     title: 'Custom L-Shaped Kitchen & Breakfast Island',
     category: 'Modular Kitchens',
     categorySlug: 'kitchen',
     image: images.projects.bilaspurKitchen,
     alt: 'Completed modular kitchen installation in Bilaspur',
     description: 'Bespoke handleless cabinetry and quartz countertops.',
     isCompanyProject: true // <--- Marks this as an authentic completed client project
   }
   ```

---

## 6. Official Brand Logo

A clean, refined typographic wordmark (**GREENWOOD KITCHEN**) is rendered in SVG code across the Navbar and Footer.

When the official vector/PNG brand logo is provided by Greenwood Kitchen:
1. Place the logo files in `src/assets/images/logo/`.
2. Update `src/components/Navbar/Navbar.jsx` and `src/components/Footer/Footer.jsx` to render the official logo asset.

---

## 7. Updating Business Details

All business contact information, opening hours, statistics, and brand statements are stored in **ONE central file**:
```
src/data/business.js
```
Update phone numbers, email, or address there; all navigation links, footers, and contact sections will update synchronously.

---

## 8. Verified Business Information Log

- **Brand:** GREENWOOD KITCHEN
- **Address:** M. A. Marketing, Shambhavi, Near ST. Xaviers, School, Vyapar Vihar, Bilaspur, C.G.
- **Main Contact:** +91 93017 45557, +91 93001 19089
- **Service Call:** +91 83193 32022
- **Email:** support@greenwoodkitchen.in
- **Business Hours:** Mon–Sat: 9:00 AM – 8:00 PM / Sunday: 10:00 AM – 2:00 PM
- **Copyright:** Copyright © 2026 Greenwood Kitchen
