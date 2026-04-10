export default function PortfolioOriana() {
  const projects = [
    {
      title: "Sistema Web de Fonoaudiología",
      description:
        "Plataforma web orientada a la gestión de pacientes y ejercicios auditivos, pensada para facilitar la organización de información y el trabajo de profesionales de la salud.",
      tech: ["HTML", "CSS", "JavaScript", "React", "Node.js"],
      link: "https://github.com/orianita1414/fono",
    },
  ];

  const skills = {
    lenguajes: ["Java", "Python", "C", "C++", "JavaScript"],
    frontend: ["HTML", "CSS", "React.js"],
    backend: ["Node.js"],
    basesDeDatos: ["MongoDB"],
    herramientas: ["Git", "GitHub", "Visual Studio Code"],
  };

  const Badge = ({ children }) => (
    <span className="inline-block rounded-full border border-fuchsia-200 bg-white/80 px-3 py-1 text-sm font-medium text-slate-700 shadow-sm backdrop-blur">
      {children}
    </span>
  );

  const SectionTitle = ({ children, accent }) => (
    <div className="mb-6">
      <p className="mb-2 text-sm font-semibold uppercase tracking-[0.22em] text-fuchsia-600">
        {accent}
      </p>
      <h2 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
        {children}
      </h2>
    </div>
  );

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-fuchsia-50 text-slate-800">
      <section className="relative overflow-hidden border-b border-white/40 bg-[radial-gradient(circle_at_top_left,_rgba(217,70,239,0.16),_transparent_30%),radial-gradient(circle_at_top_right,_rgba(59,130,246,0.18),_transparent_28%),linear-gradient(135deg,#0f172a_0%,#1e1b4b_45%,#312e81_100%)] text-white">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute left-10 top-10 h-36 w-36 rounded-full bg-fuchsia-400 blur-3xl" />
          <div className="absolute bottom-10 right-10 h-44 w-44 rounded-full bg-cyan-400 blur-3xl" />
        </div>

        <div className="relative mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-[1.35fr_0.85fr] md:px-10 md:py-24">
          <div className="flex flex-col justify-center">
            <p className="mb-4 inline-flex w-fit rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-fuchsia-200 backdrop-blur">
              Portfolio profesional
            </p>
            <h1 className="text-4xl font-bold leading-tight md:text-6xl">
              Oriana Farela Ochoa
            </h1>
            <p className="mt-4 text-lg font-medium text-slate-200 md:text-2xl">
              Estudiante de Ingeniería en Sistemas de Información
            </p>
            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
              Me interesa desarrollar soluciones tecnológicas que permitan mejorar procesos y resolver problemas reales. Mi enfoque combina conocimientos técnicos, capacidad de análisis y habilidades de liderazgo, integrando tecnología y gestión para generar valor en distintos contextos.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="https://github.com/orianita1414"
                target="_blank"
                rel="noreferrer"
                className="rounded-2xl bg-fuchsia-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-fuchsia-500/30 transition hover:-translate-y-0.5 hover:bg-fuchsia-400"
              >
                Ver GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/orianafarela"
                target="_blank"
                rel="noreferrer"
                className="rounded-2xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/15"
              >
                Ver LinkedIn
              </a>
            </div>
          </div>

          <div className="flex items-center justify-center">
            <div className="relative flex h-80 w-80 items-center justify-center rounded-[2.5rem] border border-white/20 bg-white/10 p-4 shadow-2xl backdrop-blur-xl">
              <div className="absolute inset-3 rounded-[2rem] bg-gradient-to-br from-fuchsia-400/20 via-transparent to-cyan-300/20" />
              <div className="relative flex h-full w-full items-center justify-center rounded-[2rem] border border-dashed border-white/30 bg-slate-900/20 text-center text-sm text-slate-200">
                Espacio para tu foto
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-14 md:px-10">
        <div className="grid gap-8 md:grid-cols-3">
          {[
            ["Ubicación", "Corrientes, Argentina"],
            ["Email", "orianafarela4@gmail.com"],
            ["Perfil", "Software / Web"],
          ].map(([label, value]) => (
            <div
              key={label}
              className="rounded-3xl border border-white/60 bg-white/80 p-6 shadow-lg shadow-fuchsia-100/40 ring-1 ring-fuchsia-100 backdrop-blur"
            >
              <p className="text-sm font-semibold uppercase tracking-wide text-fuchsia-600">{label}</p>
              <p className="mt-3 text-lg font-semibold text-slate-900 break-all">{value}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-6 md:px-10 md:py-10">
        <SectionTitle accent="Perfil">Sobre mí</SectionTitle>
        <div className="rounded-[2rem] border border-fuchsia-100 bg-white/85 p-8 shadow-xl shadow-fuchsia-100/40 ring-1 ring-fuchsia-50 backdrop-blur">
          <p className="text-base leading-8 text-slate-600">
            Soy estudiante de Ingeniería en Sistemas de Información en la Universidad de la Cuenca del Plata. Actualmente me encuentro enfocada en fortalecer mi perfil profesional a través de proyectos vinculados al desarrollo web, la organización de información y la mejora de procesos digitales. También me interesa el liderazgo, el trabajo en equipo y el análisis como herramientas para aportar valor en entornos reales.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-10 md:px-10">
        <SectionTitle accent="Stack">Tecnologías y herramientas</SectionTitle>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {[
            ["Lenguajes", skills.lenguajes],
            ["Frontend", skills.frontend],
            ["Backend", skills.backend],
            ["Bases de datos", skills.basesDeDatos],
            ["Herramientas", skills.herramientas],
          ].map(([title, items], index) => (
            <div
              key={title}
              className={`rounded-[2rem] border p-6 shadow-lg backdrop-blur ${
                index % 2 === 0
                  ? "border-fuchsia-100 bg-gradient-to-br from-white to-fuchsia-50/80 shadow-fuchsia-100/40"
                  : "border-cyan-100 bg-gradient-to-br from-white to-cyan-50/80 shadow-cyan-100/40"
              } ${title === "Herramientas" ? "md:col-span-2 xl:col-span-1" : ""}`}
            >
              <h3 className="mb-4 text-lg font-semibold text-slate-900">{title}</h3>
              <div className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <Badge key={item}>{item}</Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-10 md:px-10">
        <SectionTitle accent="Proyecto">Proyecto destacado</SectionTitle>
        <div className="grid gap-6">
          {projects.map((project) => (
            <article
              key={project.title}
              className="rounded-[2rem] border border-fuchsia-100 bg-white/90 p-8 shadow-xl shadow-fuchsia-100/40 ring-1 ring-fuchsia-50 backdrop-blur"
            >
              <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                <div>
                  <h3 className="text-2xl font-bold text-slate-950">{project.title}</h3>
                  <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600">
                    {project.description}
                  </p>
                </div>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex rounded-2xl bg-gradient-to-r from-fuchsia-500 to-violet-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-fuchsia-200/50 transition hover:-translate-y-0.5"
                >
                  Ver repositorio
                </a>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {project.tech.map((item) => (
                  <Badge key={item}>{item}</Badge>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-10 md:px-10">
        <SectionTitle accent="Contacto">Trabajemos juntas</SectionTitle>
        <div className="rounded-[2rem] bg-[linear-gradient(135deg,#111827_0%,#312e81_55%,#7c3aed_100%)] p-8 text-white shadow-2xl shadow-violet-200/30">
          <p className="max-w-2xl text-base leading-7 text-slate-200">
            Estoy interesada en seguir creciendo profesionalmente en proyectos vinculados al desarrollo web, la gestión de información y la mejora de procesos digitales.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="mailto:orianafarela4@gmail.com"
              className="rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-slate-900 shadow-sm"
            >
              Enviarme un email
            </a>
            <a
              href="https://github.com/orianita1414"
              target="_blank"
              rel="noreferrer"
              className="rounded-2xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur"
            >
              GitHub
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
