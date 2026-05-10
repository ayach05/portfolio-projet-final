import { motion } from "framer-motion";

function HeroSection() {
  return (
    <section id="accueil" className="flex min-h-screen items-center justify-center px-6 pt-24">
      <div className="mx-auto max-w-5xl text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4 text-sm uppercase tracking-[0.3em] text-purple-400"
        >
          Portfolio professionnel
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-extrabold md:text-7xl"
        >
          Bonjour, je suis{" "}
          <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Aya Chahid
          </span>
        </motion.h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-300">
          Étudiante en programmation, passionnée par le développement web moderne,
          React, Node.js et les applications interactives en temps réel.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
          <a href="#projets" className="rounded-full bg-purple-500 px-8 py-3 font-semibold hover:bg-purple-600">
            Voir mes projets
          </a>
          <a href="#contact" className="rounded-full border border-white/20 px-8 py-3 font-semibold hover:bg-white/10">
            Me contacter
          </a>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;