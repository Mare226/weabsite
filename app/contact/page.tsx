export default function ContactPage() {
  return (
    <section className="section space-y-6">
      <h1 className="text-3xl font-black">Kontakt</h1>
      <p className="text-white/75">Piši na <a href="mailto:hello@whb.si" className="text-accent">hello@whb.si</a> ali oddaj sporočilo spodaj.</p>
      <form className="card grid gap-4 p-5">
        <input placeholder="Ime" className="rounded-lg border border-white/20 bg-black/40 px-3 py-2" />
        <input placeholder="Email" className="rounded-lg border border-white/20 bg-black/40 px-3 py-2" />
        <textarea placeholder="Sporočilo" className="min-h-28 rounded-lg border border-white/20 bg-black/40 px-3 py-2" />
        <button className="rounded-full bg-accent px-6 py-3 font-bold text-black">Pošlji</button>
      </form>
    </section>
  );
}
