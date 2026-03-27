import Link from 'next/link';

export default function CartPage() {
  return (
    <section className="section space-y-6">
      <h1 className="text-3xl font-black">Košarica</h1>
      <div className="card p-6 text-white/80">Košarica je trenutno prazna. Dodaj produkte in nadaljuj na Stripe-ready checkout.</div>
      <div className="flex gap-3">
        <button className="rounded-full bg-accent px-6 py-3 font-bold text-black">Nadaljuj na checkout</button>
        <Link href="/shop" className="rounded-full border border-white/30 px-6 py-3">Nazaj v shop</Link>
      </div>
    </section>
  );
}
