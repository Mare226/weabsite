import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/lib/types';

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="card overflow-hidden">
      <div className="relative h-52 w-full">
        <Image src={product.images[0].src} alt={product.images[0].alt} fill className="object-cover" />
      </div>
      <div className="space-y-2 p-4">
        <p className="text-xs uppercase tracking-wide text-white/60">{product.category.replace('-', ' ')}</p>
        <h3 className="text-lg font-semibold">{product.title}</h3>
        <p className="text-sm text-white/70">{product.description}</p>
        <div className="flex items-center justify-between pt-2">
          <span className="font-bold">€{product.priceEUR}</span>
          <Link href={`/product/${product.handle}`} className="rounded-full bg-accent px-4 py-2 text-sm font-semibold text-black hover:shadow-neon">
            Poglej
          </Link>
        </div>
      </div>
    </article>
  );
}
