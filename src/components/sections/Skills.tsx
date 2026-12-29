
const skillGroups = [
  {
    number: "01",
    title: "Desenvolvimento",
    subtitle: "Frontend & aplicações web",
    description:
      "Construção de interfaces e aplicações web modernas, com foco em organização, experiência de uso e funcionalidades.",
    skills: [
      "TypeScript",
      "JavaScript",
      "React",
      "Next.js",
      "HTML",
      "CSS",
    ],
    featured: true,
  },
  {
    number: "02",
    title: "Backend & Dados",
    subtitle: "Serviços, APIs & persistência",
    description:
      "Desenvolvimento de funcionalidades de backend, integração entre sistemas e organização de dados.",
    skills: [
      "PHP",
      "Node.js",
      "APIs REST",
      "PostgreSQL",
      "Supabase",
      "Modelagem de dados",
    ],
  },
  {
    number: "03",
    title: "Ferramentas",
    subtitle: "Desenvolvimento & produtividade",
    description:
      "Ferramentas utilizadas no fluxo de desenvolvimento, versionamento, terminal e publicação de aplicações.",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "PowerShell",
      "Vercel",
      "Terminal Linux",
    ],
  },
  {
    number: "04",
    title: "Tecnologia & Operações",
    subtitle: "Experiência prática em TI",
    description:
      "Conhecimentos construídos na atuação com suporte técnico, infraestrutura e sistemas utilizados em ambientes empresariais.",
    skills: [
      "Suporte técnico",
      "Infraestrutura de TI",
      "Troubleshooting",
      "Redes",
      "Sistemas hospitalares",
      "Gestão de ativos",
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="relative overflow-hidden border-t border-white/[0.07] py-24 sm:py-32"
    >
      {/* Ambient background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-48 top-40 h-[420px] w-[420px] rounded-full bg-blue-500/[0.045] blur-[130px]"
      />

      <div className="container relative">
        {/* Header */}
        <div className="grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-end lg:gap-20">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-violet-400" />
              <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-violet-300">
                04 / Stack & competências
              </span>
            </div>

            <h2
              id="skills-title"
              className="mt-7 max-w-2xl text-5xl font-semibold leading-[0.96] tracking-[-0.065em] text-white sm:text-6xl lg:text-7xl"
            >
              Ferramentas
              <br />
              <span className="bg-gradient-to-r from-violet-300 via-violet-400 to-blue-400 bg-clip-text text-transparent">
                para construir.
              </span>
            </h2>
          </div>

          <div className="max-w-lg lg:pb-2">
            <p className="text-base leading-8 text-white/60 sm:text-lg">
              Uma combinação de desenvolvimento Full Stack, tecnologias de
              dados e experiência prática em infraestrutura e suporte de TI.
            </p>

            <p className="mt-5 text-sm leading-7 text-white/35">
              Tecnologias e ferramentas que fazem parte dos meus estudos,
              projetos e experiências profissionais.
            </p>
          </div>
        </div>

        {/* Skills overview */}
        <div className="mt-16 flex flex-wrap items-center gap-x-8 gap-y-3 border-y border-white/[0.08] py-5">
          <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/30">
            Áreas de conhecimento
          </span>

          <span className="text-xs text-white/55">Frontend</span>
          <span className="h-1 w-1 rounded-full bg-violet-400/70" />
          <span className="text-xs text-white/55">Backend</span>
          <span className="h-1 w-1 rounded-full bg-violet-400/70" />
          <span className="text-xs text-white/55">Dados</span>
          <span className="h-1 w-1 rounded-full bg-violet-400/70" />
          <span className="text-xs text-white/55">Infraestrutura</span>
        </div>

        {/* Skill groups */}
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {skillGroups.map((group) => (
            <article
              key={group.number}
              className={`group relative flex min-h-[340px] flex-col justify-between overflow-hidden rounded-2xl border p-7 transition-all duration-500 sm:p-9 ${
                group.featured
                  ? "border-violet-400/25 bg-gradient-to-br from-violet-500/[0.10] via-[#11111a] to-[#0b0b10]"
                  : "border-white/[0.08] bg-white/[0.02] hover:border-violet-300/25 hover:bg-violet-400/[0.025]"
              }`}
            >
              {/* Card glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full bg-violet-500/[0.06] blur-[80px] transition-opacity duration-500 group-hover:opacity-100"
              />

              <div className="relative">
                <div className="flex items-center justify-between">
                  <span
                    className={`font-mono text-[10px] tracking-[0.18em] ${
                      group.featured ? "text-violet-300" : "text-white/35"
                    }`}
                  >
                    {group.number}
                  </span>

                  <span className="font-mono text-[8px] uppercase tracking-[0.15em] text-white/25">
                    {group.skills.length.toString().padStart(2, "0")} skills
                  </span>
                </div>

                <p className="mt-8 font-mono text-[9px] uppercase tracking-[0.16em] text-white/35">
                  {group.subtitle}
                </p>

                <h3 className="mt-3 text-2xl font-semibold tracking-[-0.045em] text-white sm:text-3xl">
                  {group.title}
                </h3>

                <p className="mt-4 max-w-md text-sm leading-7 text-white/40">
                  {group.description}
                </p>
              </div>

              {/* Technologies */}
              <div className="relative mt-9">
                <div className="mb-4 h-px w-full bg-white/[0.08]" />

                <ul
                  aria-label={`Competências em ${group.title}`}
                  className="flex flex-wrap gap-2"
                >
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className={`rounded-lg border px-3 py-2 font-mono text-[9px] uppercase tracking-[0.08em] transition-all duration-300 ${
                        group.featured
                          ? "border-violet-300/15 bg-violet-300/[0.06] text-violet-100/75 hover:border-violet-300/40 hover:bg-violet-300/[0.12]"
                          : "border-white/[0.08] bg-white/[0.025] text-white/50 hover:border-violet-300/30 hover:text-white/85"
                      }`}
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Accent */}
              <div
                aria-hidden="true"
                className={`absolute bottom-0 left-0 h-px transition-all duration-500 ${
                  group.featured
                    ? "w-20 bg-gradient-to-r from-violet-400 to-blue-400 group-hover:w-36"
                    : "w-0 bg-gradient-to-r from-violet-400 to-blue-400 group-hover:w-24"
                }`}
              />
            </article>
          ))}
        </div>

        {/* Closing */}
        <div className="mt-16 flex flex-col gap-5 border-t border-white/[0.08] pt-8 sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-2xl text-lg font-medium leading-relaxed tracking-[-0.025em] text-white/55 sm:text-xl">
            Mais importante que conhecer ferramentas é saber{" "}
            <span className="text-white">
              quando e como utilizá-las para resolver um problema.
            </span>
          </p>

          <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.16em] text-white/25">
            Learn · Build · Evolve
          </span>
        </div>
      </div>
    </section>
  );
}
