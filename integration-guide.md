# Shopify + Stripe Integration Guide (MVP)

## Shopify
1. Nastavi `.env` vrednosti za Storefront API.
2. V `lib/shopify/client.ts` dodaj GraphQL query za products/collections.
3. Mapiraj Shopify response v `Product` model (`lib/types.ts`).
4. Zamenjaj `lib/data/catalog.ts` fallback v `fetchProductsFromShopify()`.
5. Dodaj cart sync endpoint (create cart, add lines, update lines).

## Stripe
1. Dodaj `STRIPE_SECRET_KEY` in `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`.
2. V `app/api/checkout/route.ts` ustvari realen Stripe checkout session.
3. V `app/api/stripe/webhook/route.ts` validiraj signature in obdelaj `checkout.session.completed`.
4. Shrani order reference (Shopify order ID ali internal order DB).

## Security
- Secret key ostane samo na serverju.
- Webhook endpoint zaščiten s Stripe signature.
- Ne logiraj občutljivih podatkov uporabnika.

## Tracking hooks
- `lib/tracking/events.ts` pripravi event dispatch za:
  - add_to_cart
  - begin_checkout
  - purchase
  - submit_custom_form
