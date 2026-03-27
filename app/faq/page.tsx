import Script from 'next/script';

const faqs = [
  { q: 'Ali wrap poškoduje barvo?', a: 'Ne. Ob pravilni aplikaciji in odstranitvi ne pušča sledi.' },
  { q: 'Kako hitro dostavite po Sloveniji?', a: 'Standardno 1–3 delovne dni po potrditvi naročila.' },
  { q: 'Ali je možen custom dizajn?', a: 'Da. Pošlji povpraševanje preko custom obrazca.' }
];

export default function FaqPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: { '@type': 'Answer', text: faq.a }
    }))
  };

  return (
    <section className="section space-y-6">
      <h1 className="text-3xl font-black">FAQ</h1>
      {faqs.map((faq) => (
        <article key={faq.q} className="card p-5">
          <h2 className="font-semibold">{faq.q}</h2>
          <p className="mt-2 text-sm text-white/75">{faq.a}</p>
        </article>
      ))}
      <Script id="faq-schema" type="application/ld+json">{JSON.stringify(schema)}</Script>
    </section>
  );
}
