import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { blogArticles } from '@/lib/data/blog';

export const metadata: Metadata = {
  title: 'WHB Guides',
  description: 'MTB wrap vodiči, nega, custom ideje in zaščita opreme za riderje v Sloveniji.'
};

export default function BlogPage() {
  return (
    <section className="section space-y-6">
      <div className="space-y-3">
        <h1 className="text-3xl font-black md:text-4xl">WHB Guides</h1>
        <p className="max-w-2xl text-white/75">
          Objavili smo {blogArticles.length} SEO člankov o wrapih, zaščiti in MTB lifestyle temi, da hitreje gradimo organski promet.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {blogArticles.map((article) => (
          <article key={article.slug} className="card overflow-hidden">
            <div className="relative h-40">
              <Image src={article.cover} alt={article.title} fill className="object-cover" />
            </div>
            <div className="space-y-2 p-4">
              <p className="text-xs uppercase tracking-wide text-accent">{article.category}</p>
              <h2 className="text-lg font-semibold leading-tight">{article.title}</h2>
              <p className="text-sm text-white/70">{article.excerpt}</p>
              <p className="text-xs text-white/50">{article.publishedAt} • {article.readTime}</p>
              <Link href={`/blog/${article.slug}`} className="inline-flex rounded-full bg-accent px-4 py-2 text-sm font-semibold text-black">
                Preberi članek
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
