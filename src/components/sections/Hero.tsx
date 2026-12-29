
"use client";

import { ArrowDown, ArrowUpRight, Terminal } from "lucide-react";
import Link from "next/link";

const codeLines = [
  {
    number: "01",
    content: (
      <>
        <span className="text-violet-300">const</span>{" "}
        <span className="text-white">developer</span>{" "}
        <span className="text-white/70">=</span>{" "}
        <span className="text-violet-300">{"{"}</span>
      </>
    ),
  },
  {
    number: "02",
    content: (
      <>
        <span className="text-white/75"> name:</span>{" "}
        <span className="text-emerald-300">&quot;Anderson Moz&quot;</span>
        <span className="text-white/70">,</span>
      </>
    ),
  },
  {
    number: "03",
    content: (
      <>
        <span className="text-white/75"> role:</span>{" "}
        <span className="text-emerald-300">
          &quot;Full Stack Developer&quot;
        </span>
        <span className="text-white/70">,</span>
      </>
    ),
  },
  {
    number: "04",
    content: (
      <>
        <span className="text-white/75"> frontend:</span>{" "}
        <span className="text-white/90">[</span>
        <span className="text-sky-300">&quot;Next.js&quot;</span>
        <span className="text-white/70">, </span>
        <span className="text-sky-300">&quot;TypeScript&quot;</span>
        <span className="text-white/90">]</span>
        <span className="text-white/70">,</span>
      </>
    ),
  },
  {
    number: "05",
    content: (
      <>
        <span className="text-white/75"> backend:</span>{" "}
        <span className="text-white/90">[</span>
        <span className="text-sky-300">&quot;PHP&quot;</span>
        <span className="text-white/70">, </span>
        <span className="text-sky-300">&quot;Node.js&quot;</span>
        <span className="text-white/90">]</span>
        <span className="text-white/70">,</span>
      </>
    ),
  },
  {
    number: "06",
    content: (
      <>
        <span className="text-white/75"> database:</span>{" "}
        <span className="text-sky-300">&quot;PostgreSQL&quot;</span>
        <span className="text-white/70">,</span>
      </>
    ),
  },
  {
    number: "07",
    content: (
      <>
        <span className="text-white/75"> focus:</span>{" "}
        <span className="text-amber-300">&quot;real problems&quot;</span>
      </>
    ),
  },
  {
    number: "08",
    content: (
      <>
        <span className="text-violet-300">{"}"}</span>
        <span className="text-white/70">;</span>
      </>
    ),
  },
];

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-[#08090d]"
    >
      {/* Background atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute left-[5%] top-[15%] h-72 w-72 rounded-full bg-violet-500/[0.09] blur-[120px]" />

        <div className="absolute right-[5%] top-[25%] h-96 w-96 rounded-full bg-blue-500/[0.08] blur-[140px]" />

        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-size-[72px_72px] mask-[linear-gradient(to_bottom,black_0%,transparent_85%)]" />
      </div>

      <div className="container relative">
        <div className="grid min-h-[calc(100svh-76px)] items-center gap-14 py-16 sm:gap-16 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20 lg:py-24">
          {/* Main content */}
          <div className="relative min-w-0">
            {/* Availability */}
            <div className="flex min-w-0 items-center gap-3">
              <span
                aria-hidden="true"
                className="relative flex h-2 w-2 shrink-0"
              >
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-400/50" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-violet-400 shadow-[0_0_12px_rgba(167,139,250,0.8)]" />
              </span>

              <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-white/65 sm:text-[10px] sm:tracking-[0.18em]">
                Disponível para CLT · PJ · Freelance
              </span>
            </div>

            {/* Name */}
            <h1
              id="hero-title"
              className="mt-7 text-[clamp(3.5rem,18vw,9.5rem)] font-bold leading-[0.82] tracking-[-0.065em] text-white sm:mt-8 sm:text-[clamp(4rem,11vw,9.5rem)] sm:tracking-[-0.075em]"
            >
              Anderson
              <br />
              <span className="text-white/45">Moz</span>
              <span className="text-violet-400">.</span>
            </h1>

            {/* Role */}
            <div className="mt-8 sm:mt-10">
              <p className="max-w-2xl text-xl font-semibold tracking-tight text-white sm:text-2xl lg:text-3xl">
                Full Stack Developer
              </p>

              <p className="mt-3 max-w-xl text-sm leading-7 text-white/55 sm:mt-4 sm:text-base">
                Desenvolvo aplicações web, APIs e sistemas de negócio,
                combinando experiência prática em tecnologia com soluções
                modernas e código organizado.
              </p>
            </div>

            {/* Stack */}
            <div className="mt-6 flex max-w-2xl flex-wrap gap-x-3 gap-y-2 font-mono text-[9px] font-semibold uppercase tracking-[0.11em] text-white/60 sm:mt-7 sm:gap-x-4 sm:text-[10px] sm:tracking-[0.13em]">
              <span>PHP</span>
              <span className="text-violet-400">·</span>
              <span>Next.js</span>
              <span className="text-violet-400">·</span>
              <span>TypeScript</span>
              <span className="text-violet-400">·</span>
              <span>Node.js</span>
              <span className="text-violet-400">·</span>
              <span>PostgreSQL</span>
            </div>

            {/* Actions */}
            <div className="mt-8 flex w-full flex-col items-stretch gap-3 xs:flex-row sm:mt-10 sm:flex-wrap sm:items-center">
              <Link
                href="#projects"
                className="group inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-full bg-violet-500 px-6 py-3.5 text-sm font-bold text-white shadow-[0_8px_30px_rgba(139,92,246,0.2)] transition-all duration-300 hover:-translate-y-1 hover:bg-violet-400 hover:shadow-[0_14px_40px_rgba(139,92,246,0.3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#08090d] sm:w-auto"
              >
                <span>Ver projetos</span>

                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 text-white transition-transform duration-300 group-hover:translate-x-0.5">
                  <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
                </span>
              </Link>

              <Link
                href="#contact"
                className="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-white/15 bg-white/[0.03] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:border-violet-300/40 hover:bg-violet-500/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#08090d] sm:w-auto"
              >
                Vamos conversar
              </Link>
            </div>
          </div>

          {/* Code terminal */}
          <div className="relative min-w-0 w-full">
            <div
              aria-hidden="true"
              className="absolute -inset-8 rounded-full bg-violet-500/[0.07] blur-3xl sm:-inset-12"
            />

            <div className="code-panel relative w-full max-w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0b0c12] shadow-[0_30px_100px_rgba(0,0,0,0.55)]">
              {/* Terminal header */}
              <div className="flex h-12 items-center justify-between border-b border-white/[0.08] px-4">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                </div>

                <div className="flex items-center gap-2 font-mono text-[9px] font-semibold uppercase tracking-[0.15em] text-white/55">
                  <Terminal size={12} strokeWidth={1.5} aria-hidden="true" />
                  developer.ts
                </div>

                <span className="h-5 w-5" />
              </div>

              {/* Code */}
              <div className="max-w-full overflow-x-auto px-3 py-5 sm:px-6 sm:py-8">
                <div className="min-w-97.5 space-y-1.5 font-mono text-[9px] leading-6 xs:text-[10px] sm:min-w-107.5 sm:space-y-2 sm:text-[11px]">
                  {codeLines.map((line) => (
                    <div key={line.number} className="flex gap-3 sm:gap-5">
                      <span className="w-5 shrink-0 select-none text-right text-white/25">
                        {line.number}
                      </span>

                      <code className="whitespace-nowrap">
                        {line.content}
                      </code>
                    </div>
                  ))}
                </div>
              </div>

              {/* Terminal footer */}
              <div className="flex items-center justify-between gap-4 border-t border-white/[0.08] px-4 py-3 sm:px-5">
                <span className="font-mono text-[8px] font-medium uppercase tracking-[0.12em] text-white/40 sm:text-[9px]">
                  TypeScript · Strict
                </span>

                <span className="flex shrink-0 items-center gap-2 font-mono text-[8px] font-medium uppercase tracking-[0.12em] text-white/55 sm:text-[9px]">
                  <span className="h-1.5 w-1.5 rounded-full bg-violet-400 shadow-[0_0_8px_rgba(167,139,250,0.8)]" />
                  System online
                </span>
              </div>
            </div>

            {/* Primary stack badge */}
            <div className="absolute -bottom-5 -left-5 hidden rounded-xl border border-white/10 bg-[#101117]/95 px-4 py-3 shadow-xl backdrop-blur sm:block">
              <div className="font-mono text-[8px] font-medium uppercase tracking-[0.14em] text-white/40">
                Stack principal
              </div>

              <div className="mt-1.5 text-xs font-semibold text-white">
                PHP <span className="text-violet-400">×</span> Next.js
              </div>
            </div>

            {/* Availability badge */}
            <div className="absolute -right-4 -top-5 hidden rounded-xl border border-violet-400/20 bg-[#101117]/95 px-4 py-3 shadow-xl backdrop-blur sm:block">
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-violet-400 shadow-[0_0_8px_rgba(167,139,250,0.8)]" />

                <span className="font-mono text-[8px] font-semibold uppercase tracking-[0.14em] text-violet-300">
                  Disponível
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="hidden items-center gap-3 pb-8 lg:flex">
          <ArrowDown
            size={14}
            strokeWidth={1.5}
            className="animate-bounce text-violet-300/70"
            aria-hidden="true"
          />

          <span className="font-mono text-[9px] font-medium uppercase tracking-[0.18em] text-white/35">
            Explore o portfólio
          </span>
        </div>
      </div>
    </section>
  );
}
