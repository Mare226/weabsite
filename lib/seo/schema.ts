import { Product } from '@/lib/types';

export function productSchema(product: Product) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.title,
    description: product.description,
    image: product.images.map((image) => image.src),
    offers: {
      '@type': 'Offer',
      priceCurrency: 'EUR',
      price: product.priceEUR,
      availability: 'https://schema.org/InStock'
    }
  };
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage'
};
