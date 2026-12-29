
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import Link from "next/link";

const footerLinks = [
  { label: "Projetos", href: "#projects" },
  { label: "Tecnologias", href: "#stack" },
  { label: "Sobre mim", href: "#about" },
  { label: "Experiência", href: "#experience" },
];

const email = "andersonmoz2018@outlook.com";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/[0.08] bg-[#08080c]">
      {/* Background details */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-0 h-[500px] w-[500px] rounded-full bg-violet-600/[0.07] blur-[140px]"
      />

      <div className="container relative">
        {/* Main CTA */}
        <section className="border-b border-white/[0.08] py-20 sm:py-28 lg:py-36">
          <div className="mb-8 flex items-center gap-3">
            <span className="h-px w-8 bg-violet-400" />
            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-violet-300">
              Próximo passo
            </span>
          </div>

          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <h2 className="text-5xl font-semibold leading-[0.98] tracking-[-0.065em] text-white sm:text-7xl lg:text-[96px]">
                Vamos criar
                <br />
                <span className="bg-gradient-to-r from-violet-300 via-violet-400 to-blue-400 bg-clip-text text-transparent">
                  algo relevante.
                </span>
              </h2>

              <p className="mt-8 max-w-lg text-sm leading-7 text-white/40 sm:text-base">
                Tem um projeto, uma oportunidade ou uma ideia que precisa sair
                do papel? Vamos conversar sobre como transformar isso em
                software.
              </p>
            </div>

            {/* CTA button */}
            <Link
              href="#contact"
              aria-label="Ir para a seção de contato"
              className="group relative flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white text-[#171326] shadow-[0_0_35px_rgba(255,255,255,0.06)] transition-all duration-300 hover:scale-110 hover:border-violet-200 hover:bg-violet-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300 focus-visible:ring-offset-4 focus-visible:ring-offset-[#08080c] sm:h-20 sm:w-20"
            >
              <ArrowUpRight
                size={29}
                color="#171326"
                strokeWidth={2.4}
                absoluteStrokeWidth
                className="relative z-10 shrink-0 opacity-100 transition-transform duration-300 ease-out group-hover:translate-x-1 group-hover:-translate-y-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </section>

        {/* Footer information */}
        <div className="grid gap-14 py-14 lg:grid-cols-[1.4fr_1fr_1fr] lg:gap-10 lg:py-16">
          {/* Identity */}
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white font-black tracking-[-0.08em] text-[#09090d]">
                AM.
              </span>

              <span className="text-sm font-semibold tracking-wide text-white">
                ANDERSON MOZ
              </span>
            </Link>

            <p className="mt-6 max-w-xs text-sm leading-7 text-white/35">
              Full Stack Developer. Desenvolvimento web, APIs e sistemas de
              negócio com PHP, Next.js e tecnologias modernas.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="mb-6 font-mono text-[9px] uppercase tracking-[0.18em] text-white/30">
              Explorar
            </p>

            <nav aria-label="Links do rodapé">
              <ul className="space-y-4">
                {footerLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-center gap-2 text-sm text-white/55 transition-colors duration-300 hover:text-white"
                    >
                      <span className="h-px w-0 bg-violet-400 transition-all duration-300 group-hover:w-4" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Contact */}
          <div>
            <p className="mb-6 font-mono text-[9px] uppercase tracking-[0.18em] text-white/30">
              Conecte-se
            </p>

            <a
              href={`mailto:${email}`}
              className="group inline-flex items-center gap-2 break-all text-sm text-white/65 transition-colors hover:text-violet-300"
            >
              <Mail size={15} aria-hidden="true" />
              {email}

              <ArrowUpRight
                size={13}
                className="shrink-0 opacity-40 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                aria-hidden="true"
              />
            </a>

            <div className="mt-7 flex items-center gap-3">
              <a
                href="https://github.com/AndersonHMoz"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-white/55 transition-all hover:border-violet-400/40 hover:bg-violet-400/10 hover:text-white"
              >
                <Github size={17} aria-hidden="true" />
              </a>

              <a
                href="https://www.linkedin.com/in/anderson-moz/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-white/55 transition-all hover:border-violet-400/40 hover:bg-violet-400/10 hover:text-white"
              >
                <Linkedin size={17} aria-hidden="true" />
              </a>

              <a
                href={`mailto:${email}`}
                aria-label="Enviar e-mail"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-white/55 transition-all hover:border-violet-400/40 hover:bg-violet-400/10 hover:text-white"
              >
                <Mail size={17} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-5 border-t border-white/[0.08] py-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[9px] uppercase tracking-[0.13em] text-white/30">
            © {new Date().getFullYear()} Anderson Moz
          </p>

          <a
            href="#top"
            className="group inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.13em] text-white/35 transition-colors hover:text-white"
          >
            Voltar ao topo

            <ArrowDown
              size={12}
              className="rotate-180 transition-transform group-hover:-translate-y-1"
              aria-hidden="true"
            />
          </a>

          <span className="font-mono text-[9px] uppercase tracking-[0.13em] text-white/25">
            Designed & developed with purpose.
          </span>
        </div>
      </div>
    </footer>
  );
}
