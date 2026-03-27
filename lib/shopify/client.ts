import { products } from '@/lib/data/catalog';

const domain = process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN;
const version = process.env.NEXT_PUBLIC_SHOPIFY_API_VERSION;
const token = process.env.SHOPIFY_STOREFRONT_API_TOKEN;

export const isShopifyConfigured = Boolean(domain && version && token);

export async function fetchProductsFromShopify() {
  if (!isShopifyConfigured) {
    return products;
  }

  // Shopify Storefront API adapter placeholder for MVP.
  // Replace with GraphQL query and map response to Product model in /lib/types.ts.
  return products;
}
