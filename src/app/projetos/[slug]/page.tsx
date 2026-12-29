
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Database,
  Layers3,
  Server,
  Workflow,
} from "lucide-react";

import { projects } from "@/data/projects";
import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";

type ProjectPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

const BASE_URL = "https://www.codemoz.com.br";

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return {
      title: "Projeto não encontrado | Anderson Moz",
    };
  }

  return {
    title: `${project.title} | Projetos de Anderson Moz`,
    description: project.description,
    alternates: {
      canonical: `${BASE_URL}/projetos/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} | Anderson Moz`,
      description: project.description,
      url: `${BASE_URL}/projetos/${project.slug}`,
      type: "article",
      images: project.image
        ? [
            {
              url: project.image,
              alt: `Interface do projeto ${project.title}`,
            },
          ]
        : [],
    },
  };
}

export default async function ProjectPage({
  params,
}: ProjectPageProps) {
  const { slug } = await params;

  const projectIndex = projects.findIndex(
    (item) => item.slug === slug
  );

  if (projectIndex === -1) {
    notFound();
  }

  const project = projects[projectIndex];

  const previousProject =
    projectIndex > 0 ? projects[projectIndex - 1] : null;

  const nextProject =
    projectIndex < projects.length - 1
      ? projects[projectIndex + 1]
      : null;

  const details = project.details;

  const engineeringItems = [
    {
      title: "Arquitetura",
      description:
        details?.architecture ??
        "Estrutura organizada para evolução e manutenção do projeto.",
      icon: Layers3,
    },
    {
      title: "Backend",
      description:
        details?.backend ??
        "Implementação das funcionalidades e regras de negócio.",
      icon: Server,
    },
    {
      title: "Banco de dados",
      description:
        details?.database ??
        "Persistência e organização das informações da aplicação.",
      icon: Database,
    },
  ];

  return (
    <main className="min-h-screen overflow-hidden bg-[#07070b] text-white">
      {/* Ambient background */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        <div className="absolute -right-64 -top-64 h-[600px] w-[600px] rounded-full bg-violet-500/[0.07] blur-[140px]" />
        <div className="absolute -left-64 top-[45%] h-[500px] w-[500px] rounded-full bg-blue-500/[0.05] blur-[140px]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.018)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.018)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:linear-gradient(to_bottom,black,transparent_75%)]" />
      </div>

      <Container size="wide" className="relative">
        {/* Navigation */}
        <nav className="flex items-center justify-between border-b border-white/[0.07] py-6">
          <Link
            href="/#projects"
            className="group inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.15em] text-white/45 transition-colors hover:text-white"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 transition-all duration-300 group-hover:border-violet-400/40 group-hover:bg-violet-400/10">
              <ArrowLeft
                size={15}
                className="transition-transform duration-300 group-hover:-translate-x-1"
              />
            </span>
            Voltar ao portfólio
          </Link>

          <span className="hidden font-mono text-[9px] uppercase tracking-[0.18em] text-white/25 sm:block">
            Anderson Moz / Projetos
          </span>
        </nav>

        {/* Hero */}
        <header className="relative grid gap-12 pb-14 pt-16 sm:pb-20 sm:pt-24 lg:grid-cols-[1fr_260px] lg:items-end lg:gap-16">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.17em] text-violet-300">
                <span className="h-1.5 w-1.5 rounded-full bg-violet-400 shadow-[0_0_12px_rgba(167,139,250,0.8)]" />
                Estudo de caso
              </span>

              <span className="h-1 w-1 rounded-full bg-white/20" />

              <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-white/35">
                {project.category}
              </span>
            </div>

            <h1 className="mt-8 max-w-5xl text-5xl font-semibold leading-[0.96] tracking-[-0.065em] sm:text-7xl lg:text-[clamp(4.5rem,8vw,8rem)]">
              {project.title}
              <span className="text-violet-300">.</span>
            </h1>

            <p className="mt-8 max-w-2xl text-base leading-8 text-white/50 sm:text-lg sm:leading-9">
              {project.description}
            </p>
          </div>

          <div className="flex flex-row flex-wrap gap-8 border-t border-white/10 pt-6 lg:flex-col lg:gap-7 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <div>
              <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/30">
                Categoria
              </span>
              <p className="mt-2 text-sm font-medium text-white/80">
                {project.category}
              </p>
            </div>

            {project.year && (
              <div>
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/30">
                  Ano
                </span>
                <p className="mt-2 text-sm font-medium text-white/80">
                  {project.year}
                </p>
              </div>
            )}

            {project.status && (
              <div>
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/30">
                  Status
                </span>
                <div className="mt-2">
                  <Badge variant="accent">{project.status}</Badge>
                </div>
              </div>
            )}
          </div>
        </header>

        {/* Main visual */}
        <section aria-label="Apresentação visual do projeto">
          <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0b0b12] p-2 sm:p-3">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-violet-500/10 blur-[100px]"
            />

            <div className="relative overflow-hidden rounded-xl border border-white/[0.07] bg-[#08080c]">
              <div className="flex h-11 items-center justify-between border-b border-white/[0.07] bg-white/[0.025] px-4 sm:px-5">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-white/20" />
                  <span className="h-2 w-2 rounded-full bg-white/20" />
                  <span className="h-2 w-2 rounded-full bg-white/20" />
                </div>

                <div className="hidden max-w-[240px] flex-1 rounded-md border border-white/[0.06] bg-white/[0.025] px-3 py-1 text-center font-mono text-[8px] text-white/25 sm:block">
                  {project.slug}
                </div>

                <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-white/25">
                  Preview / 01
                </span>
              </div>

              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#08080c]">
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={`Interface de ${project.title}`}
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 1600px"
                    className="object-contain object-center p-2 transition-transform duration-700 group-hover:scale-[1.015] sm:p-5"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center">
                    <div className="text-center">
                      <Layers3
                        size={36}
                        className="mx-auto text-violet-300/60"
                      />
                      <p className="mt-4 font-mono text-xs uppercase tracking-widest text-white/30">
                        {project.title}
                      </p>
                    </div>
                  </div>
                )}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"
                />
              </div>
            </div>

            <div className="relative flex flex-wrap items-center justify-between gap-3 px-3 py-4 sm:px-4">
              <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/30">
                Interface do produto
              </span>

              <span className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.12em] text-violet-300/80">
                <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
                Projeto autoral
              </span>
            </div>
          </div>
        </section>

        {/* Technologies */}
        <section className="border-b border-white/[0.07] py-10 sm:py-14">
          <div className="grid gap-6 lg:grid-cols-[220px_1fr] lg:gap-12">
            <div>
              <span className="font-mono text-[9px] uppercase tracking-[0.17em] text-violet-300">
                01 / Tecnologias
              </span>

              <h2 className="mt-3 text-xl font-semibold tracking-tight">
                Stack utilizada
              </h2>
            </div>

            <div className="flex flex-wrap content-start gap-2">
              {project.technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-lg border border-white/[0.09] bg-white/[0.025] px-3.5 py-2.5 font-mono text-[9px] uppercase tracking-[0.1em] text-white/55 transition-all duration-300 hover:border-violet-400/30 hover:bg-violet-400/[0.06] hover:text-violet-200"
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Engineering */}
        <section className="border-b border-white/[0.07] py-16 sm:py-24">
          <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
            <div>
              <span className="font-mono text-[9px] uppercase tracking-[0.17em] text-violet-300">
                02 / Engenharia
              </span>

              <h2 className="mt-5 max-w-md text-3xl font-semibold leading-[1.08] tracking-[-0.045em] sm:text-4xl">
                Construído com intenção. Estruturado para evoluir.
              </h2>

              <p className="mt-6 max-w-sm text-sm leading-7 text-white/40">
                Cada decisão técnica considera organização, manutenção,
                integração e evolução contínua do produto.
              </p>
            </div>

            <div className="space-y-0">
              {engineeringItems.map((item, index) => {
                const Icon = item.icon;

                return (
                  <article
                    key={item.title}
                    className="group grid gap-4 border-b border-white/[0.08] py-6 first:pt-0 sm:grid-cols-[48px_1fr] sm:gap-6"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.025] text-violet-300 transition-all duration-300 group-hover:border-violet-400/30 group-hover:bg-violet-400/10">
                      <Icon size={18} strokeWidth={1.6} />
                    </div>

                    <div>
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-[9px] text-violet-300/60">
                          0{index + 1}
                        </span>

                        <h3 className="text-base font-semibold text-white">
                          {item.title}
                        </h3>
                      </div>

                      <p className="mt-3 max-w-xl text-sm leading-7 text-white/45">
                        {item.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Highlights */}
        {details?.highlights && details.highlights.length > 0 && (
          <section className="border-b border-white/[0.07] py-16 sm:py-24">
            <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
              <div>
                <span className="font-mono text-[9px] uppercase tracking-[0.17em] text-violet-300">
                  03 / Diferenciais
                </span>

                <h2 className="mt-5 max-w-sm text-3xl font-semibold leading-tight tracking-[-0.045em] sm:text-4xl">
                  O que faz parte do projeto.
                </h2>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {details.highlights.map((highlight, index) => (
                  <div
                    key={highlight}
                    className="flex gap-3 rounded-xl border border-white/[0.08] bg-white/[0.02] p-5 transition-colors duration-300 hover:border-violet-400/20"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-violet-400/10 text-violet-300">
                      <Check size={12} strokeWidth={2.2} />
                    </span>

                    <div>
                      <span className="font-mono text-[8px] text-white/25">
                        ITEM {String(index + 1).padStart(2, "0")}
                      </span>

                      <p className="mt-2 text-sm leading-6 text-white/65">
                        {highlight}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Project navigation */}
        <section className="py-16 sm:py-24">
          <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="font-mono text-[9px] uppercase tracking-[0.17em] text-violet-300">
                Continuidade
              </span>

              <h2 className="mt-4 max-w-lg text-3xl font-semibold leading-tight tracking-[-0.045em] sm:text-4xl">
                Conheça outros projetos.
              </h2>
            </div>

            <Link
              href="/#contact"
              className="group inline-flex items-center gap-2 text-sm font-medium text-white/65 transition-colors hover:text-violet-300"
            >
              Vamos conversar
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </Link>
          </div>

          <div className="mt-10 grid gap-3 sm:grid-cols-2">
            {previousProject ? (
              <Link
                href={`/projetos/${previousProject.slug}`}
                className="group rounded-xl border border-white/[0.08] bg-white/[0.02] p-6 transition-all duration-300 hover:border-violet-400/30 hover:bg-violet-400/[0.035]"
              >
                <span className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-white/30">
                  <ArrowLeft size={12} />
                  Projeto anterior
                </span>

                <div className="mt-6 flex items-center justify-between gap-4">
                  <h3 className="text-xl font-semibold tracking-tight text-white/85 transition-colors group-hover:text-violet-200">
                    {previousProject.title}
                  </h3>

                  <ArrowUpRight
                    size={17}
                    className="text-white/30 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-violet-300"
                  />
                </div>
              </Link>
            ) : (
              <div className="rounded-xl border border-white/[0.06] bg-white/[0.015] p-6">
                <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/25">
                  Portfólio
                </span>
                <p className="mt-6 text-sm text-white/35">
                  Este é um dos projetos apresentados no portfólio.
                </p>
              </div>
            )}

            {nextProject ? (
              <Link
                href={`/projetos/${nextProject.slug}`}
                className="group rounded-xl border border-white/[0.08] bg-white/[0.02] p-6 transition-all duration-300 hover:border-violet-400/30 hover:bg-violet-400/[0.035]"
              >
                <span className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-white/30">
                  Próximo projeto
                  <ArrowRight size={12} />
                </span>

                <div className="mt-6 flex items-center justify-between gap-4">
                  <h3 className="text-xl font-semibold tracking-tight text-white/85 transition-colors group-hover:text-violet-200">
                    {nextProject.title}
                  </h3>

                  <ArrowUpRight
                    size={17}
                    className="text-white/30 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-violet-300"
                  />
                </div>
              </Link>
            ) : (
              <div className="rounded-xl border border-white/[0.06] bg-white/[0.015] p-6">
                <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/25">
                  Próximo passo
                </span>
                <p className="mt-6 text-sm text-white/35">
                  Novos projetos serão apresentados por aqui.
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Footer */}
        <footer className="flex flex-col justify-between gap-4 border-t border-white/[0.07] py-7 sm:flex-row sm:items-center">
          <Link
            href="/"
            className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/45 transition-colors hover:text-white"
          >
            Anderson Moz
            <span className="text-violet-300">.</span>
          </Link>

          <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-white/25">
            Desenvolvedor Full Stack · Brasil
          </span>
        </footer>
      </Container>
    </main>
  );
}
