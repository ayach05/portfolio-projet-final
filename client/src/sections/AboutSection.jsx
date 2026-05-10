function AboutSection() {
  return (
    <section id="apropos" className="px-6 py-24">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-purple-400">À propos</p>
          <h2 className="mt-3 text-3xl font-bold md:text-5xl">
            Passionnée par le code et les solutions utiles.
          </h2>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/5 p-8 text-slate-300">
          <p>
            Je développe des interfaces modernes et responsives avec React. J’aime
            créer des projets propres, bien structurés et faciles à utiliser.
          </p>
          <p className="mt-4">
            Ce portfolio présente mes compétences, mes projets et mon évolution comme
            future développeuse full-stack.
          </p>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;