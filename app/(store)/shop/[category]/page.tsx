import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ProductCard } from '@/components/ui/product-card';
import { categories, getProductsByCategory } from '@/lib/data/catalog';

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category } = await params;
  const current = categories.find((item) => item.slug === category);
  if (!current) return { title: 'Kategorija ni najdena' };
  return {
    title: current.name,
    description: current.intro
  };
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const current = categories.find((item) => item.slug === category);
  if (!current) notFound();

  const categoryProducts = getProductsByCategory(category);

  return (
    <section className="section">
      <h1 className="text-3xl font-black">{current.name}</h1>
      <p className="mt-2 max-w-2xl text-white/70">{current.intro}</p>
      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {categoryProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
