import Image from 'next/image';
import Link from 'next/link';
import { ProductCard } from '@/components/ui/product-card';
import { categories, products } from '@/lib/data/catalog';

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="section relative z-10 space-y-6 py-20 md:py-28">
          <p className="text-sm uppercase tracking-[0.2em] text-accent">Wrapped Helmets & Bikes</p>
          <h1 className="max-w-3xl text-4xl font-black leading-tight md:text-6xl">Zaščiti finish. Naredi ga svojega.</h1>
          <p className="max-w-xl text-white/80">Premium wrapi in zaščita za riderje, ki jim je pomemben stil, natančnost in trail-ready vzdržljivost.</p>
          <div className="flex gap-3">
            <Link href="/shop" className="rounded-full bg-accent px-6 py-3 font-semibold text-black">Kupi zdaj</Link>
            <Link href="/custom-order" className="rounded-full border border-white/30 px-6 py-3 font-semibold">Custom wrap</Link>
          </div>
        </div>
        <div className="absolute inset-0 opacity-35">
          <Image src="https://images.unsplash.com/photo-1511994298241-608e28f14fde?auto=format&fit=crop&w=1800&q=80" alt="MTB rider in bike detail" fill className="object-cover" priority />
        </div>
      </section>

      <section className="section">
        <h2 className="text-2xl font-bold">Kategorije</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <Link key={category.slug} href={`/shop/${category.slug}`} className="card p-5 hover:border-accent">
              <h3 className="font-semibold">{category.name}</h3>
              <p className="mt-2 text-sm text-white/70">{category.intro}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <h2 className="text-2xl font-bold">Zakaj WHB</h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-3">
          {['Prva slovenska znamka za helmet wrape', 'Premium materiali + precision fit', 'Hitra dostava po Sloveniji + odzivna podpora'].map((usp) => (
            <li key={usp} className="card p-5 text-sm text-white/80">{usp}</li>
          ))}
        </ul>
      </section>

      <section className="section">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">Izpostavljeni produkti</h2>
          <Link href="/shop" className="text-sm text-accent">Vsi produkti</Link>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {products.slice(0, 3).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="section">
        <div className="card grid gap-6 p-6 md:grid-cols-2 md:p-8">
          <div>
            <h2 className="text-2xl font-bold">Custom-made wraps</h2>
            <p className="mt-3 text-white/80">Povej model kolesa ali čelade, pošlji referenco in WHB pripravi personaliziran wrap z high-end zaključkom.</p>
            <Link href="/custom-order" className="mt-5 inline-block rounded-full bg-accent px-5 py-3 font-semibold text-black">Začni povpraševanje</Link>
          </div>
          <div className="space-y-3 text-sm text-white/70">
            <p>1. Oddaj povpraševanje.</p>
            <p>2. Potrdi predlog dizajna.</p>
            <p>3. Prejmi wrap in nadgradi svoj ride.</p>
          </div>
        </div>
      </section>
    </>
  );
}
