import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Script from 'next/script';
import { blogArticles, getArticleBySlug } from '@/lib/data/blog';

export function generateStaticParams() {
  return blogArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: 'Članek ni najden' };

  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/blog/${article.slug}` },
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: 'article',
      images: [article.cover]
    }
  };
}

export default async function BlogArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const related = blogArticles.filter((item) => item.category === article.category && item.slug !== article.slug).slice(0, 3);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: article.title,
    description: article.excerpt,
    image: article.cover,
    datePublished: article.publishedAt,
    author: { '@type': 'Organization', name: 'WHB' },
    publisher: { '@type': 'Organization', name: 'WHB' },
    keywords: article.keywords.join(', ')
  };

  return (
    <article className="section space-y-8">
      <nav className="text-sm text-white/60">
        <Link href="/blog" className="hover:text-accent">Blog</Link> / <span>{article.title}</span>
      </nav>

      <header className="space-y-3">
        <p className="text-xs uppercase tracking-wider text-accent">{article.category}</p>
        <h1 className="max-w-4xl text-3xl font-black md:text-5xl">{article.title}</h1>
        <p className="max-w-3xl text-white/75">{article.excerpt}</p>
        <p className="text-sm text-white/50">Objavljeno: {article.publishedAt} • Branje: {article.readTime}</p>
      </header>

      <div className="card space-y-5 p-6 text-white/85">
        {article.content.map((paragraph) => (
          <p key={paragraph} className="leading-7">{paragraph}</p>
        ))}
      </div>

      <div className="card p-6">
        <h2 className="text-xl font-semibold">Nadaljuj z nakupom</h2>
        <p className="mt-2 text-sm text-white/70">Zaščiti finish in personaliziraj svoj ride z WHB kolekcijo.</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href="/shop" className="rounded-full bg-accent px-5 py-2 text-sm font-semibold text-black">Pojdi v shop</Link>
          <Link href="/custom-order" className="rounded-full border border-white/20 px-5 py-2 text-sm">Custom naročilo</Link>
        </div>
      </div>

      <section>
        <h2 className="text-2xl font-bold">Povezani članki</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {related.map((item) => (
            <Link key={item.slug} href={`/blog/${item.slug}`} className="card p-4 hover:border-accent">
              <p className="text-sm font-semibold">{item.title}</p>
              <p className="mt-2 text-xs text-white/60">{item.readTime}</p>
            </Link>
          ))}
        </div>
      </section>

      <Script id={`blog-schema-${article.slug}`} type="application/ld+json">
        {JSON.stringify(schema)}
      </Script>
    </article>
  );
}
