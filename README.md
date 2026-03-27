# WHB Storefront MVP

Premium, mobile-first Next.js storefront za WHB (Wrapped Helmets & Bikes).

## Stack
- Next.js (App Router) + TypeScript
- Tailwind CSS
- SEO-ready metadata + schema
- Shopify-ready service layer
- Stripe-ready checkout placeholders

## Setup
```bash
npm install
npm run dev
```

Kopiraj `.env.example` v `.env.local` in izpolni vrednosti.

## Implementirano
- Home + shop + kategorije + produkt + custom order + about + FAQ + kontakt + košarica
- Blog sekcija z 30+ objavljenimi SEO članki + gallery placeholder za nadaljnjo rast
- API placeholderji za checkout, Stripe webhook in tracking
- `robots.ts` + `sitemap.ts`

## Arhitektura
- `app/` strani in API rute
- `components/` reusable UI + layout
- `lib/data/` mock catalog (enostavna zamenjava z Shopify)
- `lib/shopify/` adapter sloj
- `lib/stripe/` payment abstraction
- `lib/tracking/` analytics event hook
- `lib/seo/` schema helperji

## Opombe
- Če so v repozitoriju dodani uradni WHB logotipi, zamenjaj placeholder datoteke v `public/assets/logos/`.
- Za produkcijo uporabi lokalno hostane slike ali zanesljiv CDN.
