"use client";

import {
  ArrowDownRight,
  ArrowUpRight,
  Braces,
  Code2,
  Database,
  Layers3,
  Terminal,
  Zap,
} from "lucide-react";
import { useState } from "react";

const stackGroups = [
  {
    id: "frontend",
    label: "01",
    title: "Frontend",
    subtitle: "Experiência e interface",
    description:
      "Interfaces modernas e responsivas, com atenção à experiência do usuário, organização dos componentes e consistência visual.",
    icon: Code2,
    technologies: [
      { name: "Next.js", detail: "App Router · SSR · SSG" },
      { name: "React", detail: "Component architecture" },
      { name: "TypeScript", detail: "Static typing" },
      { name: "Tailwind CSS", detail: "UI · Responsive design" },
    ],
  },
  {
    id: "backend",
    label: "02",
    title: "Backend",
    subtitle: "Lógica e integração",
    description:
      "Desenvolvimento de funcionalidades, APIs e regras de negócio para aplicações web e sistemas de gestão.",
    icon: Braces,
    technologies: [
      { name: "PHP", detail: "Backend · APIs" },
      { name: "Node.js", detail: "APIs · Services" },
      { name: "REST", detail: "API integration" },
      { name: "Next.js", detail: "Server-side logic" },
    ],
  },
  {
    id: "data",
    label: "03",
    title: "Dados",
    subtitle: "Persistência e estrutura",
    description:
      "Organização e manipulação de dados com foco em integridade, consistência e manutenção das aplicações.",
    icon: Database,
    technologies: [
      { name: "PostgreSQL", detail: "Relational database" },
      { name: "SQL", detail: "Queries · Modeling" },
      { name: "Supabase", detail: "Database · Auth" },
      { name: "Prisma", detail: "ORM · Type-safe data" },
    ],
  },
  {
    id: "engineering",
    label: "04",
    title: "Engineering",
    subtitle: "Ferramentas e práticas",
    description:
      "Práticas e ferramentas para organizar o desenvolvimento, versionar projetos e manter ambientes de trabalho.",
    icon: Terminal,
    technologies: [
      { name: "Git", detail: "Version control" },
      { name: "Linux", detail: "Server environments" },
      { name: "SOLID", detail: "Software principles" },
      { name: "Clean Code", detail: "Code organization" },
    ],
  },
];

const appliedExperience = [
  {
    number: "01",
    title: "Automação",
    description:
      "Contato com automação de processos e soluções voltadas à eficiência operacional.",
    icon: Zap,
  },
  {
    number: "02",
    title: "Aquecimento solar",
    description:
      "Experiência prática com instalação de sistemas de aquecimento solar residencial.",
    icon: Layers3,
  },
  {
    number: "03",
    title: "Piscinas",
    description:
      "Contato com instalação e soluções de aquecimento solar para piscinas.",
    icon: Database,
  },
];

const principles = [
  {
    number: "01",
    label: "Architecture",
    title: "Simplicidade primeiro",
    description:
      "Estruturas claras, decisões conscientes e complexidade somente quando necessária.",
  },
  {
    number: "02",
    label: "Quality",
    title: "Código sustentável",
    description:
      "Organização e legibilidade para facilitar manutenção e evolução.",
  },
  {
    number: "03",
    label: "Delivery",
    title: "Foco na entrega",
    description:
      "Tecnologia precisa resolver problemas e gerar resultados concretos.",
  },
];

export default function Stack() {
  const [activeGroup, setActiveGroup] = useState("frontend");

  const active = stackGroups.find((group) => group.id === activeGroup);
  const ActiveIcon = active?.icon;

  return (
    <section
      id="stack"
      aria-labelledby="stack-title"
      className="relative overflow-hidden border-t border-white/[0.07] bg-[#08080c] py-24 sm:py-28 lg:py-36"
    >
      {/* Ambient background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-64 top-20 h-[500px] w-[500px] rounded-full bg-violet-600/[0.07] blur-[150px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-64 top-[45%] h-[500px] w-[500px] rounded-full bg-blue-600/[0.06] blur-[150px]"
      />

      <div className="container relative">
        {/* Header */}
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-20">
          <div>
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-8 bg-violet-400" />
              <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-violet-300">
                03 / Technology stack
              </span>
            </div>

            <h2
              id="stack-title"
              className="max-w-3xl text-5xl font-semibold leading-[0.94] tracking-[-0.065em] text-white sm:text-6xl lg:text-[76px]"
            >
              As ferramentas
              <br />
              por trás das
              <br />
              <span className="bg-gradient-to-r from-violet-300 via-violet-400 to-blue-400 bg-clip-text text-transparent">
                soluções.
              </span>
            </h2>
          </div>

          <div className="max-w-lg lg:justify-self-end lg:pb-2">
            <p className="text-base leading-8 text-white/55 sm:text-lg">
              Uma stack voltada ao desenvolvimento de aplicações web, APIs e
              sistemas de negócio.
            </p>

            <p className="mt-5 text-sm leading-7 text-white/30">
              Cada tecnologia tem seu papel. A escolha depende do problema,
              do contexto e da necessidade de cada projeto.
            </p>

            <div className="mt-8 flex items-center gap-3">
              <span className="h-px w-7 bg-blue-400/70" />
              <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/35">
                PHP · Next.js · TypeScript
              </span>
            </div>
          </div>
        </div>

        {/* Stack explorer */}
        <div className="mt-16 overflow-hidden rounded-[26px] border border-white/[0.09] bg-[#0c0c12] shadow-[0_30px_100px_rgba(0,0,0,0.25)]">
          <div className="flex items-center justify-between border-b border-white/[0.07] px-6 py-5 sm:px-8">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.035]">
                <Code2 size={15} className="text-violet-300" />
              </span>

              <div>
                <p className="text-xs font-semibold text-white/80">
                  Technical ecosystem
                </p>
                <p className="mt-0.5 font-mono text-[8px] uppercase tracking-[0.13em] text-white/25">
                  Technologies & tools
                </p>
              </div>
            </div>

            <span className="hidden font-mono text-[9px] text-white/20 sm:block">
              SELECT / EXPLORE
            </span>
          </div>

          <div className="grid lg:grid-cols-[0.62fr_1.38fr]">
            {/* Navigation */}
            <nav
              aria-label="Categorias de tecnologia"
              className="border-b border-white/[0.07] p-3 lg:border-b-0 lg:border-r lg:p-5"
            >
              {stackGroups.map((group) => {
                const isActive = activeGroup === group.id;
                const GroupIcon = group.icon;

                return (
                  <button
                    key={group.id}
                    type="button"
                    onClick={() => setActiveGroup(group.id)}
                    aria-pressed={isActive}
                    className={`group relative flex min-h-[76px] w-full items-center gap-4 rounded-xl px-4 text-left transition-all duration-300 sm:px-5 ${
                      isActive
                        ? "bg-gradient-to-r from-violet-500/[0.12] to-blue-500/[0.06]"
                        : "hover:bg-white/[0.035]"
                    }`}
                  >
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-3 left-0 top-3 w-[2px] rounded-full bg-violet-400"
                      />
                    )}

                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-all duration-300 ${
                        isActive
                          ? "border-violet-400/20 bg-violet-400/10 text-violet-300"
                          : "border-white/[0.07] bg-white/[0.025] text-white/30 group-hover:text-white/65"
                      }`}
                    >
                      <GroupIcon size={17} strokeWidth={1.7} />
                    </span>

                    <span className="min-w-0 flex-1">
                      <span
                        className={`block text-sm font-semibold transition-colors ${
                          isActive
                            ? "text-white"
                            : "text-white/45 group-hover:text-white/80"
                        }`}
                      >
                        {group.title}
                      </span>

                      <span className="mt-1 block text-[10px] text-white/25">
                        {group.subtitle}
                      </span>
                    </span>

                    <span
                      className={`font-mono text-[9px] ${
                        isActive ? "text-violet-300" : "text-white/20"
                      }`}
                    >
                      {group.label}
                    </span>
                  </button>
                );
              })}
            </nav>

            {/* Active panel */}
            <div
              className="min-h-[370px] p-6 sm:p-9 lg:p-11"
              aria-live="polite"
            >
              {active && (
                <>
                  <div className="flex flex-col justify-between gap-7 sm:flex-row sm:items-start">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-violet-300">
                          {active.label} / {active.id}
                        </span>

                        <span className="h-px w-6 bg-white/15" />

                        <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-white/25">
                          Selected category
                        </span>
                      </div>

                      <div className="mt-5 flex items-center gap-3">
                        {ActiveIcon && (
                          <ActiveIcon
                            size={23}
                            strokeWidth={1.6}
                            className="text-violet-300"
                          />
                        )}

                        <h3 className="text-3xl font-semibold tracking-[-0.05em] text-white sm:text-4xl">
                          {active.title}
                        </h3>
                      </div>
                    </div>

                    <p className="max-w-sm text-xs leading-7 text-white/35 sm:text-right">
                      {active.description}
                    </p>
                  </div>

                  <div className="mt-10 grid gap-3 sm:grid-cols-2">
                    {active.technologies.map((technology, index) => (
                      <article
                        key={technology.name}
                        className="group relative overflow-hidden rounded-xl border border-white/[0.07] bg-white/[0.018] p-5 transition-all duration-300 hover:border-violet-400/25 hover:bg-violet-400/[0.035]"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <span className="text-base font-semibold tracking-tight text-white/90 transition-colors group-hover:text-white">
                            {technology.name}
                          </span>

                          <ArrowUpRight
                            size={14}
                            className="text-white/20 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-violet-300"
                          />
                        </div>

                        <p className="mt-3 font-mono text-[8px] uppercase tracking-[0.13em] text-white/30">
                          {technology.detail}
                        </p>

                        <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-violet-400 to-blue-400 transition-all duration-500 group-hover:w-full" />

                        <span className="absolute right-5 top-5 font-mono text-[8px] text-white/15">
                          0{index + 1}
                        </span>
                      </article>
                    ))}
                  </div>

                  <div className="mt-8 flex items-center gap-3 border-t border-white/[0.07] pt-6">
                    <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
                    <span className="font-mono text-[8px] uppercase tracking-[0.15em] text-white/30">
                      {active.technologies.length} technologies in this group
                    </span>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Applied experience */}
        <div className="mt-24">
          <div className="mb-9 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-7 bg-blue-400" />
                <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-blue-300">
                  Beyond software
                </span>
              </div>

              <h3 className="max-w-2xl text-3xl font-semibold leading-tight tracking-[-0.045em] text-white sm:text-4xl">
                Tecnologia também
                <br />
                aplicada ao mundo real.
              </h3>
            </div>

            <p className="max-w-sm text-xs leading-6 text-white/30">
              Experiências práticas que ampliam a visão sobre tecnologia,
              operação e resolução de problemas.
            </p>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            {appliedExperience.map((item) => {
              const ItemIcon = item.icon;

              return (
                <article
                  key={item.title}
                  className="group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-[#0c0c12] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/20 hover:bg-[#101019] sm:p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[9px] text-white/20">
                      {item.number}
                    </span>

                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.07] bg-white/[0.025] text-blue-300/70 transition-all duration-300 group-hover:border-blue-400/20 group-hover:bg-blue-400/10 group-hover:text-blue-300">
                      <ItemIcon size={17} strokeWidth={1.6} />
                    </span>
                  </div>

                  <h4 className="mt-8 text-lg font-semibold tracking-tight text-white">
                    {item.title}
                  </h4>

                  <p className="mt-3 text-xs leading-6 text-white/35">
                    {item.description}
                  </p>

                  <div className="mt-7 h-px w-full bg-white/[0.07]">
                    <div className="h-px w-0 bg-blue-400 transition-all duration-500 group-hover:w-1/3" />
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Engineering principles */}
        <div className="mt-24">
          <div className="mb-8 flex items-center gap-3">
            <span className="h-px w-7 bg-violet-400" />
            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-violet-300">
              Development principles
            </span>
          </div>

          <div className="grid gap-3 lg:grid-cols-3">
            {principles.map((principle) => (
              <article
                key={principle.number}
                className="rounded-2xl border border-white/[0.07] bg-white/[0.018] p-6 transition-colors duration-300 hover:border-violet-400/20 hover:bg-violet-400/[0.025] sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[9px] text-violet-300/70">
                    {principle.number}
                  </span>

                  <span className="font-mono text-[8px] uppercase tracking-[0.15em] text-white/25">
                    {principle.label}
                  </span>
                </div>

                <h4 className="mt-8 text-lg font-semibold tracking-tight text-white">
                  {principle.title}
                </h4>

                <p className="mt-3 text-xs leading-6 text-white/35">
                  {principle.description}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Closing */}
        <div className="mt-20 flex flex-col gap-6 border-t border-white/[0.08] pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl text-sm leading-7 text-white/35">
            Minha experiência conecta desenvolvimento de software,
            infraestrutura, operação e soluções práticas para problemas do
            mundo real.
          </p>

          <div className="flex shrink-0 items-center gap-3">
            <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-white/25">
              Technology serves the problem
            </span>

            <ArrowDownRight
              size={15}
              className="text-violet-300"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
