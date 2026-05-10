const projects = [
  {
    title: "Aya Portfolio",
    description: "Portfolio personnel développé avec React pour présenter mes compétences et mes projets.",
    tech: "React · CSS · JavaScript",
    github: "https://github.com/ayach05/Aya_Portfolio",
  },
  {
    title: "Projet Web Full-Stack",
    description: "Projet de développement web avec frontend, backend et gestion des données.",
    tech: "React · Node.js · Express",
    github: "https://github.com/ayach05",
  },
  {
    title: "Projets de programmation",
    description: "Mes autres projets de cours et exercices publiés sur GitHub.",
    tech: "JavaScript · PHP · Swift · SQL",
    github: "https://github.com/ayach05?tab=repositories",
  },
];

function ProjectsSection() {
  return (
    <section id="projets" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm uppercase tracking-[0.3em] text-purple-400">
          Projets
        </p>

        <h2 className="mt-3 text-3xl font-bold md:text-5xl">
          Mes projets GitHub
        </h2>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.title}
              className="rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:-translate-y-2 hover:bg-white/10"
            >
              <h3 className="text-xl font-bold">{project.title}</h3>

              <p className="mt-4 text-slate-300">
                {project.description}
              </p>

              <p className="mt-6 text-sm text-purple-300">
                {project.tech}
              </p>

              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-block rounded-full bg-purple-500 px-5 py-2 text-sm font-semibold hover:bg-purple-600"
              >
                Voir sur GitHub
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProjectsSection;