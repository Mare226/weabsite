import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: {
    default: 'WHB | Wrapped Helmets & Bikes',
    template: '%s | WHB'
  },
  description: 'Premium wrapi za kolesa in čelade. Zaščiti finish in personaliziraj svoj ride.',
  openGraph: {
    title: 'WHB - Wrapped Helmets & Bikes',
    description: 'Protect the finish. Make it yours.',
    type: 'website',
    locale: 'sl_SI'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'WHB - Premium wraps'
  },
  alternates: {
    canonical: '/'
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="sl">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
