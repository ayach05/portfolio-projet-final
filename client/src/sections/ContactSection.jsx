function ContactSection() {
  return (
    <section id="contact" className="bg-slate-900 px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <p className="text-sm uppercase tracking-[0.3em] text-purple-400">Contact</p>
        <h2 className="mt-3 text-3xl font-bold md:text-5xl">Travaillons ensemble</h2>

        <form className="mt-10 grid gap-4 rounded-3xl border border-white/10 bg-white/5 p-6">
          <input className="rounded-xl bg-slate-950 px-4 py-3 outline-none ring-purple-500 focus:ring-2" placeholder="Votre nom" />
          <input className="rounded-xl bg-slate-950 px-4 py-3 outline-none ring-purple-500 focus:ring-2" placeholder="Votre email" />
          <textarea className="min-h-32 rounded-xl bg-slate-950 px-4 py-3 outline-none ring-purple-500 focus:ring-2" placeholder="Votre message"></textarea>
          <button className="rounded-xl bg-purple-500 px-6 py-3 font-semibold hover:bg-purple-600">
            Envoyer le message
          </button>
        </form>
      </div>
    </section>
  );
}

export default ContactSection;