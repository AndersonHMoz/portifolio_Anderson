
const expertise = [
  {
    number: "01",
    title: "Full Stack Development",
    statement: "Do problema à aplicação.",
    description:
      "Desenvolvimento de aplicações web completas, conectando interfaces, regras de negócio, APIs e bancos de dados em soluções integradas.",
    capabilities: ["Next.js", "React", "TypeScript", "PHP"],
    featured: true,
  },
  {
    number: "02",
    title: "Backend & APIs",
    statement: "A lógica por trás da experiência.",
    description:
      "Construção de serviços, APIs e funcionalidades que conectam sistemas, organizam informações e atendem às regras de negócio.",
    capabilities: ["PHP", "Node.js", "REST APIs", "PostgreSQL"],
  },
  {
    number: "03",
    title: "Business Systems",
    statement: "Tecnologia conectada à operação.",
    description:
      "Desenvolvimento de sistemas orientados a processos empresariais, como cadastros, usuários, permissões, vendas, estoque e operações.",
    capabilities: ["ERP", "SQL", "Permissões", "Processos"],
  },
  {
    number: "04",
    title: "Automation & Integration",
    statement: "Conectando processos e sistemas.",
    description:
      "Integrações e automações para reduzir atividades repetitivas e tornar fluxos de trabalho mais organizados.",
    capabilities: ["Integrações", "Scripts", "APIs", "Workflows"],
  },
  {
    number: "05",
    title: "AI-Assisted Development",
    statement: "IA como ferramenta. Engenharia como direção.",
    description:
      "Utilização de ferramentas de inteligência artificial como apoio à pesquisa, documentação, debugging e exploração de soluções durante o desenvolvimento.",
    capabilities: ["AI Tools", "Prompt Engineering", "Debugging", "Code Review"],
  },
];

export default function Expertise() {
  return (
    <section
      id="expertise"
      aria-labelledby="expertise-title"
      className="relative overflow-hidden border-t border-white/[0.07] py-24 sm:py-32"
    >
      {/* Background atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-52 top-20 h-[480px] w-[480px] rounded-full bg-violet-600/[0.055] blur-[140px]"
      />

      <div className="container relative">
        {/* Section heading */}
        <div className="grid gap-10 lg:grid-cols-[1fr_0.85fr] lg:items-end lg:gap-20">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-violet-400" />
              <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-violet-300">
                01 / Expertise
              </span>
            </div>

            <h2
              id="expertise-title"
              className="mt-7 max-w-2xl text-5xl font-semibold leading-[0.96] tracking-[-0.065em] text-white sm:text-6xl lg:text-7xl"
            >
              Mais que código.
              <br />
              <span className="bg-gradient-to-r from-violet-300 via-violet-400 to-blue-400 bg-clip-text text-transparent">
                Soluções reais.
              </span>
            </h2>
          </div>

          <div className="max-w-lg lg:pb-2">
            <p className="text-base leading-8 text-white/65 sm:text-lg">
              Desenvolvimento Full Stack com uma visão que vai além da
              interface: entender o problema, estruturar a solução e conectar
              tecnologia aos processos de negócio.
            </p>

            <p className="mt-5 text-sm leading-7 text-white/40">
              Minha experiência combina desenvolvimento de software com uma
              base prática em suporte técnico, infraestrutura e sistemas
              empresariais.
            </p>
          </div>
        </div>

        {/* Featured expertise */}
        <div className="mt-20">
          <div className="mb-5 flex items-center justify-between">
            <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/30">
              Áreas de atuação
            </span>

            <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-white/25">
              05 disciplinas
            </span>
          </div>

          {expertise.map((item) =>
            item.featured ? (
              <article
                key={item.number}
                className="group relative overflow-hidden rounded-3xl border border-violet-300/20 bg-gradient-to-br from-violet-500/[0.11] via-[#11111a] to-[#0b0b10] p-7 transition-colors duration-500 hover:border-violet-300/35 sm:p-10 lg:p-12"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-violet-500/[0.10] blur-[100px] transition-opacity duration-500 group-hover:bg-violet-500/[0.16]"
                />

                <div className="relative grid gap-12 lg:grid-cols-[1fr_0.85fr] lg:items-end">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[10px] text-violet-300">
                        {item.number}
                      </span>

                      <span className="h-px w-8 bg-violet-400/50" />

                      <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-violet-200/70">
                        Principal área
                      </span>
                    </div>

                    <h3 className="mt-8 max-w-xl text-3xl font-semibold leading-[1.05] tracking-[-0.055em] text-white sm:text-5xl lg:text-6xl">
                      {item.title}
                    </h3>

                    <p className="mt-4 text-base font-medium text-violet-200/80 sm:text-lg">
                      {item.statement}
                    </p>
                  </div>

                  <div>
                    <p className="max-w-lg text-sm leading-7 text-white/55 sm:text-base">
                      {item.description}
                    </p>

                    <div className="mt-7 flex flex-wrap gap-2">
                      {item.capabilities.map((capability) => (
                        <span
                          key={capability}
                          className="rounded-full border border-white/10 bg-white/[0.045] px-3.5 py-2 font-mono text-[9px] uppercase tracking-[0.12em] text-white/65 transition-colors hover:border-violet-300/30 hover:text-white"
                        >
                          {capability}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-10 h-px w-24 bg-gradient-to-r from-violet-400 to-blue-400 transition-all duration-500 group-hover:w-48 sm:left-12"
                />
              </article>
            ) : null,
          )}
        </div>

        {/* Secondary expertise */}
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {expertise
            .filter((item) => !item.featured)
            .map((item) => (
              <article
                key={item.number}
                className="group relative flex min-h-[270px] flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02] p-7 transition-all duration-500 hover:-translate-y-1 hover:border-violet-300/25 hover:bg-violet-400/[0.035] sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] tracking-[0.15em] text-violet-300/80">
                      {item.number}
                    </span>

                    <span className="h-2 w-2 rounded-full bg-white/15 transition-all duration-300 group-hover:bg-violet-400 group-hover:shadow-[0_0_12px_rgba(167,139,250,0.7)]" />
                  </div>

                  <h3 className="mt-9 text-2xl font-semibold tracking-[-0.045em] text-white sm:text-[28px]">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm font-medium text-white/65">
                    {item.statement}
                  </p>

                  <p className="mt-5 max-w-lg text-sm leading-7 text-white/40">
                    {item.description}
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap gap-2">
                  {item.capabilities.map((capability) => (
                    <span
                      key={capability}
                      className="rounded-lg border border-white/[0.08] bg-white/[0.025] px-2.5 py-1.5 font-mono text-[8px] uppercase tracking-[0.12em] text-white/45 transition-colors group-hover:border-violet-300/20 group-hover:text-violet-200/80"
                    >
                      {capability}
                    </span>
                  ))}
                </div>

                <div
                  aria-hidden="true"
                  className="absolute bottom-0 left-7 h-px w-0 bg-gradient-to-r from-violet-400 to-blue-400 transition-all duration-500 group-hover:w-20 sm:left-8"
                />
              </article>
            ))}
        </div>

        {/* Positioning */}
        <div className="mt-20 grid gap-10 border-y border-white/[0.08] py-10 md:grid-cols-2 md:gap-16 md:py-12">
          <div>
            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-violet-300">
              Para equipes
            </span>

            <h3 className="mt-5 max-w-md text-2xl font-semibold leading-tight tracking-[-0.04em] text-white sm:text-3xl">
              Desenvolvimento conectado ao negócio.
            </h3>

            <p className="mt-4 max-w-md text-sm leading-7 text-white/40">
              Participação no desenvolvimento de aplicações, integração entre
              sistemas, organização de dados e construção de funcionalidades.
            </p>
          </div>

          <div className="md:border-l md:border-white/[0.08] md:pl-12">
            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-blue-300">
              Para negócios
            </span>

            <h3 className="mt-5 max-w-md text-2xl font-semibold leading-tight tracking-[-0.04em] text-white sm:text-3xl">
              Processos que podem evoluir com tecnologia.
            </h3>

            <p className="mt-4 max-w-md text-sm leading-7 text-white/40">
              Sistemas internos, aplicações web, APIs e integrações pensados
              para necessidades reais de operação.
            </p>
          </div>
        </div>

        {/* Closing statement */}
        <div className="flex flex-col gap-5 pt-10 sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-2xl text-xl font-medium leading-relaxed tracking-[-0.035em] text-white/65 sm:text-2xl">
            O código é parte da solução.
            <span className="text-white">
              {" "}Entender o problema é o começo de tudo.
            </span>
          </p>

          <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-white/30">
            Understand → Build → Improve
          </span>
        </div>
      </div>
    </section>
  );
}
