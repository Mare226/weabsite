import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-graphite">
      <div className="section grid gap-8 md:grid-cols-4">
        <div>
          <p className="text-lg font-bold">WHB</p>
          <p className="mt-2 text-sm text-white/70">Protect the finish. Make it yours.</p>
        </div>
        <div>
          <p className="font-semibold">Kategorije</p>
          <ul className="mt-2 space-y-2 text-sm text-white/70">
            <li><Link href="/shop/bike-wraps">Wrapi za kolesa</Link></li>
            <li><Link href="/shop/helmet-wraps">Wrapi za čelade</Link></li>
            <li><Link href="/shop/protection-wraps">Zaščitni wrapi</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-semibold">Pomoč</p>
          <ul className="mt-2 space-y-2 text-sm text-white/70">
            <li><Link href="/faq">FAQ</Link></li>
            <li><Link href="/contact">Kontakt</Link></li>
            <li><Link href="/custom-order">Custom naročilo</Link></li>
            <li><Link href="/blog">WHB Guides</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-semibold">Skupnost</p>
          <p className="mt-2 text-sm text-white/70">Novice, dropi in guide-i za riderje v Sloveniji.</p>
        </div>
      </div>
    </footer>
  );
}
