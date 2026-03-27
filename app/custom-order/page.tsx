export default function CustomOrderPage() {
  return (
    <section className="section space-y-8">
      <h1 className="text-3xl font-black">Custom wrap naročilo</h1>
      <p className="max-w-2xl text-white/75">Custom postopek je enostaven: oddaš model, WHB pripravi predlog, ti potrdiš in prejmeš precision-fit wrap.</p>

      <div className="card space-y-3 p-5 text-sm text-white/80">
        <p>1. Izpolni obrazec.</p>
        <p>2. Priloži fotografijo ali referenco dizajna.</p>
        <p>3. Prejmi ponudbo in okviren čas izdelave (običajno 3–7 dni).</p>
      </div>

      <form className="card grid gap-4 p-5" action="#" method="post">
        <label className="grid gap-2 text-sm">Ime in priimek<input className="rounded-lg border border-white/20 bg-black/40 px-3 py-2" name="name" required /></label>
        <label className="grid gap-2 text-sm">Email<input type="email" className="rounded-lg border border-white/20 bg-black/40 px-3 py-2" name="email" required /></label>
        <label className="grid gap-2 text-sm">Model kolesa / čelade<input className="rounded-lg border border-white/20 bg-black/40 px-3 py-2" name="model" required /></label>
        <label className="grid gap-2 text-sm">Opis želja<textarea className="min-h-24 rounded-lg border border-white/20 bg-black/40 px-3 py-2" name="details" required /></label>
        <label className="grid gap-2 text-sm">Link do reference (opcijsko)<input className="rounded-lg border border-white/20 bg-black/40 px-3 py-2" name="reference" /></label>
        <button className="rounded-full bg-accent px-6 py-3 font-bold text-black">Pošlji povpraševanje</button>
      </form>
    </section>
  );
}
