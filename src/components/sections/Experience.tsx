
"use client";

import { motion } from "framer-motion";
import {
  Code2,
  GraduationCap,
  Hospital,
  Laptop,
  Server,
  Wrench
} from "lucide-react";

type ExperienceItem = {
  period: string;
  category: string;
  role: string;
  company: string;
  description: string;
  activities: string[];
  icon: React.ComponentType<{ size?: number; strokeWidth?: number }>;
};

const experiences: ExperienceItem[] = [
  {
    period: "OUT — DEZ / 2024",
    category: "SISTEMAS HOSPITALARES",
    role: "Técnico em Sistemas",
    company: "Instituto de Oncologia e Hematologia Maringá Ltda.",
    description:
      "Atuação com suporte ao sistema de gestão hospitalar MV, atendimento aos usuários e acompanhamento de chamados relacionados ao funcionamento do sistema.",
    activities: [
      "Sistema hospitalar MV",
      "Atendimento de chamados",
      "Suporte aos usuários",
      "Análise e correções",
    ],
    icon: Hospital,
  },
  {
    period: "SET / 2022 — FEV / 2024",
    category: "TECNOLOGIA E INFRAESTRUTURA",
    role: "Técnico de Informática",
    company: "Unidade de Ensino Superior Ingá Ltda. — UNINGÁ",
    description:
      "Atuação no suporte de tecnologia em ambiente hospitalar e educacional, com manutenção de computadores e redes, suporte remoto aos profissionais e auxílio ao sistema de gestão hospitalar Tasy.",
    activities: [
      "Manutenção preventiva e corretiva",
      "Suporte remoto a médicos e equipes",
      "Redes e computadores",
      "Sistema hospitalar Tasy",
      "Impressoras e suprimentos",
      "Documentação de Engenharia Clínica",
    ],
    icon: Server,
  },
];

const independentWork = [
  {
    icon: Code2,
    title: "Desenvolvimento Full Stack",
    description:
      "Projetos independentes envolvendo aplicações web, interfaces, funcionalidades de backend e integração com bancos de dados.",
    technologies: ["Next.js", "React", "TypeScript", "Node.js"],
  },
  {
    icon: Laptop,
    title: "Sistemas de negócio",
    description:
      "Desenvolvimento de projetos próprios voltados à organização de processos, cadastros, operações e necessidades de negócio.",
    technologies: ["PHP", "PostgreSQL", "APIs", "Sistemas web"],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="relative overflow-hidden border-t border-white/[0.07] py-24 sm:py-28 lg:py-32"
    >
      {/* Ambient background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-48 top-20 h-96 w-96 rounded-full bg-violet-500/[0.07] blur-[140px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 bottom-20 h-96 w-96 rounded-full bg-blue-500/[0.06] blur-[140px]"
      />

      <div className="container relative z-10">
        {/* Heading */}
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            <span className="eyebrow">Experiência profissional</span>

            <h2
              id="experience-title"
              className="mt-6 max-w-xl text-4xl font-semibold leading-[0.98] tracking-[-0.06em] text-white sm:text-5xl lg:text-6xl"
            >
              Experiência real.
              <br />
              <span className="bg-gradient-to-r from-violet-300 to-blue-300 bg-clip-text text-transparent">
                Visão de tecnologia.
              </span>
            </h2>
          </div>

          <div className="max-w-2xl lg:pt-4">
            <p className="text-base leading-8 text-white/60 sm:text-lg">
              Minha experiência profissional reúne suporte técnico,
              infraestrutura e sistemas hospitalares. Esse contato direto
              com operações reais também influencia a forma como desenvolvo
              software e penso em soluções.
            </p>

            <p className="mt-5 text-sm leading-7 text-white/40 sm:text-base">
              Além da experiência profissional, desenvolvo projetos
              independentes com tecnologias web, explorando frontend,
              backend, bancos de dados e sistemas de negócio.
            </p>
          </div>
        </div>

        {/* Professional experience */}
        <div className="mt-16 sm:mt-20">
          <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-violet-300">
                01 / Histórico profissional
              </span>

              <h3 className="mt-2 text-xl font-semibold tracking-tight text-white sm:text-2xl">
                Trajetória em tecnologia
              </h3>
            </div>

            <span className="rounded-full border border-white/10 px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.12em] text-white/35">
              Experiências profissionais
            </span>
          </div>

          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute bottom-8 left-5 top-8 w-px bg-gradient-to-b from-violet-400/50 via-blue-400/20 to-transparent sm:left-6"
            />

            <div className="space-y-4">
              {experiences.map((experience, index) => {
                const Icon = experience.icon;

                return (
                  <motion.article
                    key={experience.role}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.08,
                    }}
                    className="group relative grid gap-5 rounded-2xl border border-white/[0.08] bg-[#10111b]/75 p-5 transition-all duration-300 hover:border-violet-300/25 hover:bg-[#131421] sm:grid-cols-[52px_1fr] sm:gap-7 sm:p-8"
                  >
                    <div className="relative z-10 flex h-10 w-10 items-center justify-center rounded-xl border border-violet-300/20 bg-[#151522] text-violet-300 transition-colors group-hover:border-violet-300/40 group-hover:bg-violet-400/10">
                      <Icon
                        size={18}
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-violet-300">
                          {experience.category}
                        </span>

                        <span className="h-px w-6 bg-white/15" />

                        <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-white/35">
                          {experience.period}
                        </span>
                      </div>

                      <h4 className="mt-4 text-xl font-semibold tracking-[-0.035em] text-white sm:text-2xl">
                        {experience.role}
                      </h4>

                      <p className="mt-2 text-xs font-medium leading-6 text-white/45 sm:text-sm">
                        {experience.company}
                      </p>

                      <p className="mt-5 max-w-3xl text-sm leading-7 text-white/50">
                        {experience.description}
                      </p>

                      <div className="mt-6 flex flex-wrap gap-2">
                        {experience.activities.map((activity) => (
                          <span
                            key={activity}
                            className="rounded-md border border-white/[0.08] bg-white/[0.025] px-2.5 py-1.5 font-mono text-[8px] uppercase tracking-[0.08em] text-white/45"
                          >
                            {activity}
                          </span>
                        ))}
                      </div>

                      {index === 1 && (
                        <div className="mt-6 flex items-start gap-3 border-t border-white/[0.07] pt-5">
                          <Wrench
                            size={16}
                            strokeWidth={1.5}
                            className="mt-0.5 shrink-0 text-blue-300"
                            aria-hidden="true"
                          />

                          <div>
                            <p className="text-xs font-semibold text-white/75">
                              Atuação em Engenharia Clínica
                            </p>

                            <p className="mt-1 text-xs leading-6 text-white/40">
                              Documentação e acompanhamento de manutenções
                              preventivas e corretivas dos equipamentos das
                              unidades hospitalares 1 e 2.
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>

        {/* Independent projects */}
        <div className="mt-20 border-t border-white/[0.08] pt-12 sm:mt-24">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-blue-300">
                02 / Desenvolvimento independente
              </span>

              <h3 className="mt-3 text-2xl font-semibold tracking-[-0.045em] text-white sm:text-3xl">
                Além da experiência formal.
              </h3>

              <p className="mt-3 max-w-2xl text-sm leading-7 text-white/40">
                Projetos próprios para colocar conhecimentos de desenvolvimento
                em prática e construir soluções digitais.
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-full border border-blue-300/15 bg-blue-300/[0.05] px-3 py-2">
              <Code2 size={13} className="text-blue-300" />
              <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-blue-200/70">
                Projetos pessoais
              </span>
            </div>
          </div>

          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            {independentWork.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.article
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="rounded-2xl border border-white/[0.08] bg-[#10111b]/65 p-6 transition-colors duration-300 hover:border-blue-300/20 sm:p-8"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-300/15 bg-blue-300/[0.06] text-blue-300">
                    <Icon size={19} strokeWidth={1.6} aria-hidden="true" />
                  </div>

                  <h4 className="mt-7 text-lg font-semibold text-white">
                    {item.title}
                  </h4>

                  <p className="mt-3 text-sm leading-7 text-white/45">
                    {item.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {item.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-md border border-white/[0.08] px-2.5 py-1.5 font-mono text-[8px] uppercase tracking-[0.1em] text-white/40"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* Education note */}
        <div className="mt-5 flex flex-col gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 sm:flex-row sm:items-center sm:p-7">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violet-300/15 bg-violet-300/[0.06] text-violet-300">
            <GraduationCap size={20} strokeWidth={1.5} aria-hidden="true" />
          </div>

          <div>
            <p className="text-sm font-semibold text-white">
              Aprendizado contínuo
            </p>

            <p className="mt-1 text-xs leading-6 text-white/40 sm:text-sm">
              Análise e Desenvolvimento de Sistemas — UniCV. Formação em
              andamento, com previsão de conclusão em julho de 2027.
            </p>
          </div>
        </div>

        {/* Closing */}
        <div className="mt-14 max-w-4xl border-t border-white/[0.08] pt-8 sm:mt-16">
          <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-violet-300">
            O que levo para o desenvolvimento
          </span>

          <p className="mt-5 text-xl font-medium leading-8 tracking-[-0.035em] text-white/55 sm:text-2xl sm:leading-9 lg:text-3xl">
            <span className="text-white">
              Entender a operação também faz parte de desenvolver software.
            </span>{" "}
            Minha vivência com suporte, infraestrutura e sistemas ajuda a
            enxergar os problemas além da tela.
          </p>
        </div>
      </div>
    </section>
  );
}
