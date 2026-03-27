export type ProductCategory = 'bike-wraps' | 'helmet-wraps' | 'protection-wraps' | 'mtb-jersey';

export interface Product {
  id: string;
  handle: string;
  title: string;
  category: ProductCategory;
  priceEUR: number;
  description: string;
  features: string[];
  materials: string;
  fitInfo: string;
  shippingInfo: string;
  images: { src: string; alt: string }[];
  tags: string[];
  stockStatus: 'in_stock' | 'preorder' | 'out_of_stock';
}

export interface Category {
  slug: ProductCategory;
  name: string;
  intro: string;
}
