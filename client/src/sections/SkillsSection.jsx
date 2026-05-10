const skills = [
  { name: "React", level: "85%" },
  { name: "JavaScript", level: "80%" },
  { name: "Node.js / Express", level: "75%" },
  { name: "Tailwind CSS", level: "85%" },
  { name: "Socket.IO", level: "70%" },
  { name: "Docker", level: "65%" },
];

function SkillsSection() {
  return (
    <section id="competences" className="bg-slate-900 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm uppercase tracking-[0.3em] text-purple-400">Compétences</p>
        <h2 className="mt-3 text-3xl font-bold md:text-5xl">Mon stack technique</h2>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {skills.map((skill) => (
            <div key={skill.name} className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <div className="flex justify-between">
                <span>{skill.name}</span>
                <span className="text-purple-300">{skill.level}</span>
              </div>
              <div className="mt-3 h-3 rounded-full bg-slate-700">
                <div className="h-3 rounded-full bg-purple-500" style={{ width: skill.level }}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SkillsSection;