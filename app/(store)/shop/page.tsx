import type { Metadata } from 'next';
import { ProductCard } from '@/components/ui/product-card';
import { products } from '@/lib/data/catalog';

export const metadata: Metadata = {
  title: 'Shop',
  description: 'Katalog premium wrapov za kolesa in čelade.'
};

export default function ShopPage() {
  return (
    <section className="section">
      <h1 className="text-3xl font-black">Shop</h1>
      <p className="mt-2 text-white/70">Izberi wrap glede na stil vožnje, model in nivo zaščite.</p>
      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
