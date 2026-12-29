
"use client";

import {
  certifications,
  featuredCertifications,
} from "@/data/certifications";
import { motion } from "framer-motion";
import { ArrowUpRight, Award, ExternalLink } from "lucide-react";

const uniqueInstitutions = new Set(
  certifications.map((item) => item.institution),
).size;

const uniqueCategories = new Set(
  certifications.map((item) => item.category),
).size;

export default function Certifications() {
  return (
    <section
      id="certifications"
      aria-labelledby="certifications-title"
      className="relative overflow-hidden border-t border-white/[0.07] py-24 sm:py-32"
    >
      {/* Ambient background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-64 top-20 h-[420px] w-[420px] rounded-full bg-violet-600/[0.07] blur-[130px]"
      />

      <div className="container relative z-10">
        {/* Section heading */}
        <div className="grid gap-8 lg:grid-cols-[1fr_320px] lg:items-end">
          <div className="max-w-3xl">
            <div className="eyebrow">
              <span>Desenvolvimento contínuo</span>
            </div>

            <h2
              id="certifications-title"
              className="mt-6 text-4xl font-semibold leading-[1.05] tracking-[-0.055em] text-white sm:text-5xl lg:text-6xl"
            >
              Aprendizado que
              <br />
              <span className="bg-gradient-to-r from-violet-300 via-purple-300 to-blue-300 bg-clip-text text-transparent">
                evolui com a prática.
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-sm leading-7 text-white/45 sm:text-base">
              Uma trajetória de estudos em desenvolvimento de software,
              infraestrutura, redes, tecnologia e gestão de serviços de TI.
            </p>
          </div>

          <div className="hidden border-l border-white/10 pl-6 lg:block">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-violet-300/70">
              Formação profissional
            </span>

            <p className="mt-3 text-sm leading-6 text-white/50">
              Conhecimento técnico construído por meio de cursos,
              especializações e aprendizado aplicado a projetos.
            </p>
          </div>
        </div>

        {/* Statistics */}
        <div className="mt-14 grid grid-cols-2 border-y border-white/[0.08] sm:grid-cols-3">
          <div className="border-r border-white/[0.08] px-5 py-6 sm:px-7">
            <span className="font-mono text-[9px] uppercase tracking-[0.17em] text-white/35">
              Registros
            </span>

            <p className="mt-3 text-3xl font-semibold tracking-[-0.06em] text-white">
              {certifications.length.toString().padStart(2, "0")}
            </p>

            <span className="mt-1 block text-xs text-white/35">
              Cursos e certificações
            </span>
          </div>

          <div className="border-r-0 px-5 py-6 sm:border-r sm:border-white/[0.08] sm:px-7">
            <span className="font-mono text-[9px] uppercase tracking-[0.17em] text-white/35">
              Áreas de estudo
            </span>

            <p className="mt-3 text-3xl font-semibold tracking-[-0.06em] text-white">
              {uniqueCategories.toString().padStart(2, "0")}
            </p>

            <span className="mt-1 block text-xs text-white/35">
              Categorias de conhecimento
            </span>
          </div>

          <div className="col-span-2 border-t border-white/[0.08] px-5 py-6 sm:col-span-1 sm:border-l-0 sm:border-t-0 sm:px-7">
            <span className="font-mono text-[9px] uppercase tracking-[0.17em] text-white/35">
              Instituições
            </span>

            <p className="mt-3 text-3xl font-semibold tracking-[-0.06em] text-white">
              {uniqueInstitutions.toString().padStart(2, "0")}
            </p>

            <span className="mt-1 block text-xs text-white/35">
              Fontes de formação
            </span>
          </div>
        </div>

        {/* Featured certifications */}
        {featuredCertifications.length > 0 && (
          <div className="mt-20">
            <div className="mb-7 flex items-center justify-between">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-violet-300/75">
                  Seleção
                </span>

                <h3 className="mt-2 text-xl font-semibold tracking-[-0.04em] text-white sm:text-2xl">
                  Conhecimentos em destaque
                </h3>
              </div>

              <span className="hidden font-mono text-[9px] uppercase tracking-[0.15em] text-white/25 sm:block">
                Formação selecionada
              </span>
            </div>

            <div className="grid gap-4 lg:grid-cols-3">
              {featuredCertifications.map((certification, index) => (
                <motion.article
                  key={`${certification.title}-${certification.period}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group relative flex flex-col overflow-hidden rounded-xl border border-white/[0.08] bg-[#10111b]/80 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/30 hover:bg-[#141523]"
                >
                  <div
                    aria-hidden="true"
                    className="absolute right-0 top-0 h-32 w-32 rounded-full bg-violet-500/[0.06] blur-3xl transition-colors group-hover:bg-violet-500/[0.12]"
                  />

                  <div className="relative flex items-start justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-violet-400/20 bg-violet-400/[0.08]">
                      <Award
                        size={19}
                        strokeWidth={1.5}
                        className="text-violet-300"
                        aria-hidden="true"
                      />
                    </div>

                    <span className="rounded-full border border-white/[0.08] px-3 py-1 font-mono text-[9px] text-white/45">
                      {certification.duration}
                    </span>
                  </div>

                  <div className="relative mt-8 flex-1">
                    <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-violet-300/80">
                      {certification.category}
                    </span>

                    <h4 className="mt-3 text-lg font-semibold leading-snug tracking-[-0.035em] text-white transition-colors group-hover:text-violet-100">
                      {certification.title}
                    </h4>

                    <p className="mt-3 text-xs text-white/45">
                      {certification.institution}
                    </p>

                    <p className="mt-5 text-sm leading-7 text-white/45">
                      {certification.description}
                    </p>
                  </div>

                  <div className="relative mt-6 flex flex-wrap gap-2">
                    {certification.skills.slice(0, 4).map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-white/[0.07] bg-white/[0.025] px-2.5 py-1.5 font-mono text-[9px] text-white/45"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  {certification.credentialUrl && (
                    <a
                      href={certification.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative mt-7 inline-flex items-center justify-between border-t border-white/[0.08] pt-5 text-xs font-medium text-white/50 transition-colors hover:text-violet-300"
                    >
                      Consultar credencial

                      <ExternalLink
                        size={14}
                        strokeWidth={1.7}
                        aria-hidden="true"
                      />
                    </a>
                  )}
                </motion.article>
              ))}
            </div>
          </div>
        )}

        {/* Complete learning history */}
        <div className="mt-24">
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-violet-300/75">
                Histórico acadêmico
              </span>

              <h3 className="mt-3 text-2xl font-semibold tracking-[-0.045em] text-white sm:text-3xl">
                Percurso de aprendizado
              </h3>
            </div>

            <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-white/30">
              Formação e especialização
            </span>
          </div>

          <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#10111b]/60">
            {certifications.map((certification, index) => (
              <motion.article
                key={`${certification.title}-${index}`}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{
                  duration: 0.4,
                  delay: Math.min(index * 0.035, 0.2),
                }}
                className="group grid gap-4 border-b border-white/[0.06] px-5 py-5 last:border-b-0 transition-colors hover:bg-white/[0.025] sm:grid-cols-[90px_minmax(0,1fr)_auto] sm:items-center sm:gap-7 sm:px-7"
              >
                <span className="font-mono text-[10px] tracking-wide text-violet-300/65">
                  {certification.period}
                </span>

                <div className="min-w-0">
                  <h4 className="text-sm font-medium leading-6 text-white/80 transition-colors group-hover:text-white">
                    {certification.title}
                  </h4>

                  <p className="mt-1.5 text-xs text-white/35">
                    {certification.institution}
                    <span className="mx-2 text-white/15">/</span>
                    {certification.category}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-5 sm:justify-end">
                  <span className="font-mono text-[10px] text-white/35">
                    {certification.duration}
                  </span>

                  {certification.credentialUrl ? (
                    <a
                      href={certification.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Consultar credencial: ${certification.title}`}
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] text-white/40 transition-all hover:border-violet-400/30 hover:bg-violet-400/10 hover:text-violet-300"
                    >
                      <ArrowUpRight
                        size={15}
                        strokeWidth={1.7}
                        aria-hidden="true"
                      />
                    </a>
                  ) : (
                    <span
                      aria-hidden="true"
                      className="h-8 w-8"
                    />
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Closing statement */}
        <div className="mt-12 flex flex-col justify-between gap-5 border-t border-white/[0.08] pt-7 sm:flex-row sm:items-center">
          <p className="max-w-xl text-sm leading-7 text-white/40">
            A tecnologia evolui constantemente. Aprender, experimentar e
            transformar conhecimento em soluções faz parte do processo.
          </p>

          <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/30">
            Anderson Moz / Formação contínua
          </span>
        </div>
      </div>
    </section>
  );
}
