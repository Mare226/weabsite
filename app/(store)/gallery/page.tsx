import Image from 'next/image';

const gallery = [
  'https://images.unsplash.com/photo-1518655048521-f130df041f66?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1523741543316-beb7fc7023d8?auto=format&fit=crop&w=1200&q=80'
];

export default function GalleryPage() {
  return (
    <section className="section space-y-6">
      <h1 className="text-3xl font-black">Inspiration Gallery</h1>
      <div className="grid gap-4 md:grid-cols-3">
        {gallery.map((src) => (
          <div key={src} className="relative h-64 overflow-hidden rounded-2xl border border-white/10">
            <Image src={src} alt="MTB lifestyle inspiracija" fill className="object-cover" />
          </div>
        ))}
      </div>
    </section>
  );
}
