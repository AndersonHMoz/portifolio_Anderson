
"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const navigation = [
  { label: "Projetos", href: "#projects", number: "01" },
  { label: "Stack", href: "#stack", number: "02" },
  { label: "Sobre", href: "#about", number: "03" },
  { label: "Experiência", href: "#experience", number: "04" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="relative z-50 px-4 pt-4 sm:px-6 lg:px-10">
      <div className="mx-auto flex min-h-[76px] max-w-[1440px] items-center justify-between rounded-2xl border border-white/[0.08] bg-[#0b0b10]/95 px-5 shadow-[0_12px_50px_rgba(0,0,0,0.25)] backdrop-blur-2xl sm:px-7">
        {/* Identidade */}
        <Link
          href="/"
          aria-label="Anderson Moz - início"
          onClick={() => setMenuOpen(false)}
          className="group flex shrink-0 items-center gap-3"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[11px] font-black tracking-[-0.08em] !text-[#09090d] transition-all duration-300 group-hover:rotate-[-6deg] group-hover:bg-violet-200">
            AM.
          </span>

          <span className="flex flex-col">
            <span className="text-[12px] font-semibold tracking-wide text-white">
              ANDERSON MOZ
            </span>
            <span className="mt-0.5 font-mono text-[8px] uppercase tracking-[0.2em] text-white/40">
              Full Stack Developer
            </span>
          </span>
        </Link>

        {/* Navegação desktop */}
        <nav
          aria-label="Navegação principal"
          className="hidden items-center rounded-full border border-white/[0.07] bg-white/[0.025] p-1.5 lg:flex"
        >
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex items-center gap-2 rounded-full px-4 py-2.5 text-[11px] text-white/50 transition-all duration-300 hover:bg-white/[0.07] hover:text-white"
            >
              <span className="font-mono text-[8px] text-violet-400/80">
                {item.number}
              </span>
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Disponibilidade e contato */}
        <div className="hidden items-center gap-5 lg:flex">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/40" />
              <span className="relative h-2 w-2 rounded-full bg-emerald-400" />
            </span>

            <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/45">
              Open to work
            </span>
          </div>

          <Link
            href="#contact"
            className="group inline-flex h-11 items-center justify-center gap-3 rounded-xl border border-white/10 bg-white px-5 text-[11px] font-bold !text-[#09090d] opacity-100 transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-200 hover:bg-violet-200 hover:shadow-[0_8px_30px_rgba(139,92,246,0.18)]"
          >
            <span className="!text-[#09090d]">
              Vamos conversar
            </span>

            <ArrowUpRight
              size={15}
              strokeWidth={2.2}
              className="!text-[#09090d] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>

        {/* Botão mobile */}
        <button
          type="button"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white transition-colors hover:bg-white/10 lg:hidden"
        >
          {menuOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
      </div>

      {/* Menu mobile */}
      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Navegação mobile"
          className="absolute left-4 right-4 top-[88px] rounded-2xl border border-white/10 bg-[#101017] p-4 shadow-2xl sm:left-6 sm:right-6 lg:hidden"
        >
          <div className="mb-3 border-b border-white/[0.07] px-3 pb-3">
            <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/35">
              Navegação
            </span>
          </div>

          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-between rounded-xl px-3 py-4 text-sm text-white/70 transition-colors hover:bg-white/[0.05] hover:text-white"
            >
              <span>{item.label}</span>
              <span className="font-mono text-[10px] text-violet-400">
                {item.number}
              </span>
            </Link>
          ))}

          <Link
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="mt-3 flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white text-xs font-bold !text-[#09090d] transition-colors hover:bg-violet-200"
          >
            <span className="!text-[#09090d]">Vamos conversar</span>
            <ArrowUpRight size={15} className="!text-[#09090d]" />
          </Link>
        </nav>
      )}
    </header>
  );
}
