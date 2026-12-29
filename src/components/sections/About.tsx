
"use client";

import {
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  GraduationCap,
  Server,
  ShieldCheck,
} from "lucide-react";
import Image from "next/image";

const highlights = [
  {
    number: "01",
    title: "Desenvolvimento",
    description: "Aplicações web, APIs e sistemas orientados a processos de negócio.",
    icon: Code2,
  },
  {
    number: "02",
    title: "Infraestrutura",
    description: "Suporte técnico, redes, manutenção e continuidade operacional.",
    icon: Server,
  },
  {
    number: "03",
    title: "Sistemas hospitalares",
    description: "Experiência com suporte aos sistemas Tasy e MV.",
    icon: ShieldCheck,
  },
];

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative overflow-hidden border-t border-white/[0.07] bg-[#08090d] py-24 sm:py-28 lg:py-36"
    >
      {/* Background details */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-12rem] h-[32rem] w-[32rem] rounded-full bg-violet-600/[0.09] blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[-12rem] h-[25rem] w-[25rem] rounded-full bg-blue-600/[0.06] blur-[120px]"
      />

      <div className="container relative z-10">
        {/* Section heading */}
        <div className="mb-16 flex flex-col gap-5 sm:mb-20 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-8 bg-violet-400" />
              <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-violet-300">
                01 / Sobre mim
              </span>
            </div>

            <h2
              id="about-title"
              className="max-w-2xl text-4xl font-semibold leading-[1.08] tracking-[-0.055em] text-white sm:text-5xl lg:text-6xl"
            >
              Tecnologia com propósito.
              <span className="block text-white/35">
                Experiência na prática.
              </span>
            </h2>
          </div>

          <p className="max-w-xs text-sm leading-7 text-white/40">
            Um pouco sobre minha trajetória, minha formação e a forma como
            transformo conhecimento técnico em soluções.
          </p>
        </div>

        {/* Main profile */}
        <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Profile card */}
          <div className="group relative flex min-h-[390px] flex-col justify-between overflow-hidden rounded-3xl border border-white/[0.09] bg-[#101117] p-7 sm:p-9">
            <div
              aria-hidden="true"
              className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-violet-600/[0.13] blur-[90px] transition-opacity duration-700 group-hover:bg-violet-500/[0.2]"
            />

            <div className="relative z-10 flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/35">
                Perfil profissional
              </span>

              <span className="rounded-full border border-emerald-400/20 bg-emerald-400/[0.07] px-3 py-1.5 font-mono text-[9px] uppercase tracking-wider text-emerald-300">
                Disponível
              </span>
            </div>

            <div className="relative z-10 mt-12">
              <div className="relative mb-7 h-28 w-28 overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-[0_15px_60px_rgba(0,0,0,0.4)]">
                <Image
                  src="/images/profile/eu.jpg"
                  alt="Anderson Henrique Moz"
                  fill
                  sizes="112px"
                  className="object-cover"
                />
              </div>

              <h3 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                Anderson Henrique Moz
              </h3>

              <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.17em] text-violet-300">
                Full Stack Developer
              </p>

              <p className="mt-5 max-w-sm text-sm leading-7 text-white/45">
                Desenvolvedor focado em construir aplicações, sistemas e
                soluções digitais, unindo desenvolvimento de software e
                experiência em tecnologia.
              </p>
            </div>

            <div className="relative z-10 mt-10 flex items-center justify-between border-t border-white/[0.08] pt-5">
              <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-white/30">
                Maringá · Paraná · Brasil
              </span>

              <span className="flex items-center gap-2 font-mono text-[9px] text-white/45">
                <span className="h-1.5 w-1.5 rounded-full bg-violet-400 shadow-[0_0_10px_rgba(167,139,250,0.8)]" />
                CODE MOZ
              </span>
            </div>
          </div>

          {/* Biography */}
          <div className="flex flex-col justify-between rounded-3xl border border-white/[0.09] bg-[#101117] p-7 sm:p-9 lg:p-10">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-violet-300">
                Minha trajetória
              </span>

              <h3 className="mt-6 max-w-xl text-2xl font-semibold leading-tight tracking-[-0.04em] text-white sm:text-3xl">
                Mais do que escrever código, entender como a tecnologia
                resolve problemas reais.
              </h3>

              <div className="mt-7 space-y-5 text-sm leading-7 text-white/45">
                <p>
                  Sou estudante de{" "}
                  <strong className="font-medium text-white">
                    Análise e Desenvolvimento de Sistemas na UNICIV
                  </strong>
                  , com conclusão prevista para julho de 2027.
                </p>

                <p>
                  Minha experiência profissional inclui suporte técnico,
                  infraestrutura de TI, manutenção de computadores e redes,
                  atendimento a usuários e suporte a sistemas de gestão
                  hospitalar, como Tasy e MV.
                </p>

                <p>
                  No desenvolvimento, trabalho em projetos com{" "}
                  <strong className="font-medium text-white">
                    PHP, Next.js, React, TypeScript, Node.js e PostgreSQL
                  </strong>
                  , buscando construir aplicações funcionais, organizadas
                  e sustentáveis.
                </p>

                <p>
                  Também tenho experiência em Engenharia Clínica, com
                  documentação e acompanhamento de manutenções de
                  equipamentos hospitalares.
                </p>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap gap-2 border-t border-white/[0.08] pt-7">
              {["PHP", "Next.js", "React", "TypeScript", "Node.js", "PostgreSQL"].map(
                (technology) => (
                  <span
                    key={technology}
                    className="rounded-lg border border-white/[0.09] bg-white/[0.025] px-3 py-2 font-mono text-[10px] text-white/60 transition-colors hover:border-violet-400/40 hover:text-violet-200"
                  >
                    {technology}
                  </span>
                )
              )}
            </div>
          </div>
        </div>

        {/* Highlights */}
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {highlights.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.number}
                className="group rounded-2xl border border-white/[0.08] bg-[#0e0f14] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/30 hover:bg-[#12131b] sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] text-white/25">
                    / {item.number}
                  </span>

                  <Icon
                    size={19}
                    strokeWidth={1.5}
                    className="text-violet-300/70 transition-colors group-hover:text-violet-300"
                  />
                </div>

                <h3 className="mt-9 text-base font-semibold text-white">
                  {item.title}
                </h3>

                <p className="mt-3 text-xs leading-6 text-white/40">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>

        {/* Education and professional availability */}
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <div className="flex items-start gap-5 rounded-2xl border border-white/[0.08] bg-[#0e0f14] p-6 sm:p-8">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-500/[0.08] text-violet-300">
              <GraduationCap size={20} strokeWidth={1.5} />
            </div>

            <div>
              <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/30">
                Formação acadêmica
              </span>

              <h3 className="mt-3 text-base font-semibold text-white">
                Análise e Desenvolvimento de Sistemas
              </h3>

              <p className="mt-1 text-xs text-white/40">
                UNICIV · Maringá, Paraná
              </p>

              <p className="mt-3 font-mono text-[10px] text-violet-300">
                Previsão de conclusão: 07/2027
              </p>
            </div>
          </div>

          <div className="flex items-start gap-5 rounded-2xl border border-white/[0.08] bg-[#0e0f14] p-6 sm:p-8">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/[0.08] text-blue-300">
              <BriefcaseBusiness size={20} strokeWidth={1.5} />
            </div>

            <div className="flex-1">
              <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/30">
                Oportunidades profissionais
              </span>

              <h3 className="mt-3 text-base font-semibold text-white">
                Aberto a novos desafios
              </h3>

              <p className="mt-1 text-xs leading-6 text-white/40">
                Disponível para oportunidades CLT, contratos PJ e projetos
                freelance.
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {["CLT", "PJ", "Freelance"].map((type) => (
                  <span
                    key={type}
                    className="rounded-md border border-blue-400/20 bg-blue-500/[0.06] px-2.5 py-1 font-mono text-[9px] text-blue-200"
                  >
                    {type}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Closing statement */}
        <div className="relative mt-16 overflow-hidden rounded-3xl border border-violet-400/15 bg-gradient-to-br from-violet-500/[0.12] via-[#11121a] to-blue-500/[0.08] p-8 sm:mt-20 sm:p-12">
          <div
            aria-hidden="true"
            className="absolute -right-20 -top-28 h-64 w-64 rounded-full bg-violet-500/[0.12] blur-[90px]"
          />

          <div className="relative z-10 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-violet-300">
                Próximo capítulo
              </span>

              <h3 className="mt-5 max-w-2xl text-2xl font-semibold leading-tight tracking-[-0.04em] text-white sm:text-3xl lg:text-4xl">
                Transformar desafios em soluções.
                <span className="block text-white/40">
                  Uma linha de código por vez.
                </span>
              </h3>
            </div>

            <a
              href="#contact"
              className="inline-flex w-fit shrink-0 items-center gap-3 rounded-xl border border-violet-300/25 bg-violet-500/10 px-5 py-3 text-xs font-medium text-white transition-all hover:border-violet-300/50 hover:bg-violet-500/20"
            >
              Vamos conversar
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-white/[0.07] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/25">
            Anderson Henrique Moz
          </span>

          <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/25">
            Code Moz · 2026
          </span>
        </div>
      </div>
    </section>
  );
}
