
import { ArrowUpRight, Code2, Database, Layers3 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { projects } from "@/data/projects";

export default function Projects() {
  const project = projects.find((item) => item.featured);

  if (!project) return null;

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="relative overflow-hidden border-t border-white/[0.07] py-24 sm:py-32"
    >
      {/* Ambient background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 top-32 h-[450px] w-[450px] rounded-full bg-blue-500/[0.06] blur-[140px]"
      />

      <div className="container relative">
        {/* Section header */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-violet-400" />
              <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-violet-300">
                02 / Selected work
              </span>
            </div>

            <h2
              id="projects-title"
              className="mt-7 max-w-3xl text-5xl font-semibold leading-[0.98] tracking-[-0.065em] text-white sm:text-6xl lg:text-7xl"
            >
              Projetos que
              <br />
              <span className="bg-gradient-to-r from-violet-300 via-violet-400 to-blue-400 bg-clip-text text-transparent">
                resolvem problemas.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-white/45 sm:text-base">
            Desenvolvimento de software aplicado a necessidades reais:
            processos empresariais, organização de dados, integrações e
            experiências digitais.
          </p>
        </div>

        {/* Featured project */}
        <article className="group relative mt-16 overflow-hidden rounded-[28px] border border-white/[0.09] bg-[#0b0b11] shadow-[0_30px_100px_rgba(0,0,0,0.3)]">
          {/* Top identification bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.07] px-6 py-5 sm:px-9">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-400/[0.08] text-blue-300">
                <Layers3 size={17} />
              </span>

              <div>
                <p className="text-xs font-semibold text-white">
                  Projeto em destaque
                </p>
                <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.14em] text-white/35">
                  Software / Business Systems
                </p>
              </div>
            </div>

            <span className="flex items-center gap-2 rounded-full border border-emerald-400/15 bg-emerald-400/[0.06] px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.12em] text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              {project.status ?? "Em desenvolvimento"}
            </span>
          </div>

          {/* Main content */}
          <div className="grid lg:grid-cols-[0.82fr_1.18fr]">
            {/* Project details */}
            <div className="flex flex-col justify-between p-7 sm:p-9 lg:p-11">
              <div>
                <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-violet-300">
                  01 — Business platform
                </span>

                <h3 className="mt-7 max-w-lg text-4xl font-semibold leading-[1.02] tracking-[-0.06em] text-white sm:text-5xl">
                  {project.title}
                </h3>

                <p className="mt-6 max-w-lg text-sm leading-7 text-white/50 sm:text-base">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="mt-8">
                  <p className="mb-3 font-mono text-[8px] uppercase tracking-[0.18em] text-white/30">
                    Tecnologias utilizadas
                  </p>

                  <div className="flex max-w-lg flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-lg border border-white/[0.09] bg-white/[0.035] px-3 py-2 font-mono text-[9px] uppercase tracking-[0.1em] text-white/60 transition-all duration-300 hover:border-violet-400/30 hover:bg-violet-400/[0.07] hover:text-violet-200"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Case CTA */}
              <div className="mt-12">
                <Link
                  href={`/projetos/${project.slug}`}
                  aria-label={`Conhecer o projeto ${project.title}`}
                  className="group/button inline-flex min-h-14 items-center gap-5 rounded-xl bg-white px-5 py-3 text-sm font-bold !text-[#09090d] shadow-[0_8px_30px_rgba(255,255,255,0.06)] transition-all duration-300 hover:-translate-y-1 hover:bg-violet-200 hover:shadow-[0_12px_35px_rgba(139,92,246,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b0b11]"
                >
                  <span className="!text-[#09090d]">
                    Explorar projeto
                  </span>

                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#09090d] text-white transition-transform duration-300 group-hover/button:translate-x-1">
                    <ArrowUpRight size={16} />
                  </span>
                </Link>

                <p className="mt-4 font-mono text-[8px] uppercase tracking-[0.14em] text-white/25">
                  Conheça os detalhes do desenvolvimento
                </p>
              </div>
            </div>

            {/* Product presentation */}
            <div className="relative flex min-h-[320px] items-center justify-center overflow-hidden border-t border-white/[0.07] bg-[#080b13] p-5 sm:min-h-[420px] sm:p-8 lg:min-h-[570px] lg:border-l lg:border-t-0">
              {/* Background grid */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-30"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)",
                  backgroundSize: "42px 42px",
                }}
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-[65%] w-[75%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/[0.12] blur-[100px]"
              />

              {/* Screenshot frame */}
              <div className="relative z-10 w-full max-w-[760px] overflow-hidden rounded-xl border border-white/15 bg-[#10141c] shadow-[0_30px_80px_rgba(0,0,0,0.55)] transition-all duration-700 group-hover:-translate-y-1 group-hover:border-blue-300/25">
                {/* Browser header */}
                <div className="flex h-10 items-center justify-between border-b border-white/[0.08] bg-[#111722] px-3 sm:px-4">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-red-400/70" />
                    <span className="h-2 w-2 rounded-full bg-yellow-400/70" />
                    <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
                  </div>

                  <div className="mx-3 flex h-5 max-w-[220px] flex-1 items-center justify-center rounded-md border border-white/[0.06] bg-white/[0.035]">
                    <span className="truncate font-mono text-[7px] tracking-wide text-white/35">
                      erp.codemoz.com.br
                    </span>
                  </div>

                  <span className="font-mono text-[7px] text-white/25">
                    WEB
                  </span>
                </div>

                {/* Real project screenshot */}
                <div className="relative aspect-[2.2/1] w-full overflow-hidden bg-[#101722]">
                  <Image
                    src="/images/projects/orbitix-login.png"
                    alt="Tela de acesso do Orbitix ERP, plataforma de gestão empresarial"
                    fill
                    sizes="(max-width: 1024px) 90vw, 55vw"
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.015]"
                  />
                </div>
              </div>

              {/* Floating label */}
              <div className="absolute bottom-5 left-5 z-20 flex items-center gap-2 rounded-lg border border-white/10 bg-[#0b0e16]/90 px-3 py-2 backdrop-blur-xl sm:bottom-7 sm:left-7">
                <Code2 size={13} className="text-blue-300" />
                <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-white/65">
                  Real project interface
                </span>
              </div>
            </div>
          </div>
        </article>

        {/* Project characteristics */}
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 transition-colors hover:border-violet-400/20">
            <Code2 size={19} className="text-violet-300" />

            <p className="mt-5 text-sm font-semibold text-white">
              Desenvolvimento
            </p>

            <p className="mt-2 text-xs leading-6 text-white/40">
              Aplicação web, funcionalidades, regras de negócio e interfaces.
            </p>
          </div>

          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 transition-colors hover:border-blue-400/20">
            <Database size={19} className="text-blue-300" />

            <p className="mt-5 text-sm font-semibold text-white">
              Dados e backend
            </p>

            <p className="mt-2 text-xs leading-6 text-white/40">
              PHP, PostgreSQL, consultas e organização das informações.
            </p>
          </div>

          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 transition-colors hover:border-violet-400/20">
            <Layers3 size={19} className="text-violet-300" />

            <p className="mt-5 text-sm font-semibold text-white">
              Gestão empresarial
            </p>

            <p className="mt-2 text-xs leading-6 text-white/40">
              Funcionalidades voltadas à organização de operações e processos.
            </p>
          </div>
        </div>

        {/* Closing statement */}
        <div className="mt-16 flex flex-col gap-5 border-t border-white/[0.08] pt-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-violet-300">
              Desenvolvimento na prática
            </span>

            <p className="mt-3 max-w-2xl text-xl font-medium leading-relaxed tracking-[-0.035em] text-white/65 sm:text-2xl">
              Mais do que apresentar tecnologias,
              <span className="text-white">
                {" "}mostrar o que é possível construir com elas.
              </span>
            </p>
          </div>

          <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-white/25">
            Build with purpose.
          </span>
        </div>
      </div>
    </section>
  );
}
