import Image from 'next/image';
import { notFound } from 'next/navigation';
import Script from 'next/script';
import { getProductByHandle, products } from '@/lib/data/catalog';
import { productSchema } from '@/lib/seo/schema';
import { ProductCard } from '@/components/ui/product-card';

export function generateStaticParams() {
  return products.map((product) => ({ handle: product.handle }));
}

export default async function ProductPage({ params }: { params: Promise<{ handle: string }> }) {
  const { handle } = await params;
  const product = getProductByHandle(handle);
  if (!product) notFound();

  const related = products.filter((item) => item.category === product.category && item.id !== product.id).slice(0, 3);

  return (
    <section className="section space-y-10">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-4">
          <div className="relative h-72 overflow-hidden rounded-2xl border border-white/10 md:h-96">
            <Image src={product.images[0].src} alt={product.images[0].alt} fill className="object-cover" priority />
          </div>
          <div className="grid grid-cols-2 gap-3">
            {product.images.slice(1).map((image) => (
              <div key={image.src} className="relative h-32 overflow-hidden rounded-xl border border-white/10">
                <Image src={image.src} alt={image.alt} fill className="object-cover" />
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h1 className="text-3xl font-black">{product.title}</h1>
          <p className="text-2xl font-bold text-accent">€{product.priceEUR}</p>
          <p className="text-white/75">{product.description}</p>
          <ul className="space-y-2 text-sm text-white/80">
            {product.features.map((feature) => <li key={feature}>• {feature}</li>)}
          </ul>
          <button className="w-full rounded-full bg-accent px-6 py-3 font-bold text-black hover:shadow-neon">Dodaj v košarico</button>
          <div className="card space-y-3 p-4 text-sm text-white/75">
            <p><strong>Material:</strong> {product.materials}</p>
            <p><strong>Fit:</strong> {product.fitInfo}</p>
            <p><strong>Dostava:</strong> {product.shippingInfo}</p>
            <p><strong>Podpora:</strong> Odgovorimo v 24h.</p>
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-bold">Podobni produkti</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {related.map((item) => <ProductCard key={item.id} product={item} />)}
        </div>
      </div>


      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-black/95 p-3 md:hidden">
        <button className="w-full rounded-full bg-accent px-6 py-3 font-bold text-black">Dodaj v košarico • €{product.priceEUR}</button>
      </div>

      <Script id="product-schema" type="application/ld+json">
        {JSON.stringify(productSchema(product))}
      </Script>
    </section>
  );
}
