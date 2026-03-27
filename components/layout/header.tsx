import Image from 'next/image';
import Link from 'next/link';

const links = [
  { href: '/shop', label: 'Shop' },
  { href: '/custom-order', label: 'Custom naročilo' },
  { href: '/about', label: 'O WHB' },
  { href: '/faq', label: 'FAQ' },
  { href: '/contact', label: 'Kontakt' },
  { href: '/blog', label: 'Blog' }
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6">
        <Link href="/" className="relative block h-8 w-28">
          <Image src="/assets/logos/whb-logo-light.svg" alt="WHB logo" fill className="object-contain object-left" />
        </Link>
        <nav className="hidden items-center gap-5 md:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm text-white/80 hover:text-accent">
              {link.label}
            </Link>
          ))}
        </nav>
        <Link href="/cart" className="rounded-full border border-white/30 px-4 py-2 text-sm hover:border-accent hover:text-accent">
          Košarica
        </Link>
      </div>
    </header>
  );
}
