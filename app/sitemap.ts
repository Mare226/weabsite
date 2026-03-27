import type { MetadataRoute } from 'next';
import { blogArticles } from '@/lib/data/blog';
import { categories, products } from '@/lib/data/catalog';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  const staticPages = ['', '/shop', '/about', '/faq', '/contact', '/custom-order', '/cart', '/blog', '/gallery'];

  return [
    ...staticPages.map((path) => ({ url: `${base}${path}`, lastModified: new Date() })),
    ...categories.map((category) => ({ url: `${base}/shop/${category.slug}`, lastModified: new Date() })),
    ...products.map((product) => ({ url: `${base}/product/${product.handle}`, lastModified: new Date() })),
    ...blogArticles.map((article) => ({ url: `${base}/blog/${article.slug}`, lastModified: new Date(article.publishedAt) }))
  ];
}
