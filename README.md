# Abuja Service Hub (React + Vite)

Modern, multi-page, mobile-first website for matching high-demand services in Abuja (FCT), Nigeria.

## Stack
- React 19 + Vite
- React Router DOM (multi-page navigation)
- CSS Modules
- React Helmet Async (per-page SEO)
- Framer Motion (subtle interactions)
- Mobile-first responsive design

## Services covered
1. Housing & Rentals (Apo, Lugbe, Lokogoma focus)
2. Solar & Energy Solutions
3. Professional Cleaning
4. Logistics & Delivery
5. Quality Private Education
6. Private Healthcare
7. Security Services

Each service has a dedicated page with:
- SEO-optimised title, description, keywords
- JSON-LD structured data
- Market context + hotspots
- Lead capture form
- Direct Call + WhatsApp buttons

## Getting started

```bash
cd abuja-service-hub-react
npm install
npm run dev
```

Open the URL shown (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

Deploy the `dist/` folder to Netlify, Vercel, GitHub Pages, or any static host.

## Configuration

Edit contact details in:
`src/data/services.js` → `CONTACT` object

Phone, WhatsApp number and email are used site-wide.

## Next: Admin panel
The lead forms currently simulate success. Next step is a simple admin dashboard to view and manage submissions (can use Supabase, Firebase, or a small Node/Express + DB backend).

## SEO notes
- Per-page meta via react-helmet-async
- Semantic HTML + clear headings
- Service schema on category pages
- Content written to answer real search intent and be useful for AI search engines (ChatGPT, Claude, Perplexity, etc.)
- For strongest Google ranking consider later migration to Next.js (SSR/SSG) or pre-rendering.

Built to be extensive, interactive and conversion-focused while remaining fast and maintainable.
