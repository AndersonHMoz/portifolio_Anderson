
"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  Mail,
  MessageCircle,
  Workflow,
} from "lucide-react";

const EMAIL = "andersonmoz2018@outlook.com";
const WHATSAPP = "5544999686576";

const whatsappMessages = {
  hiring:
    "Olá, Anderson! Encontrei seu portfólio e gostaria de conversar sobre uma oportunidade profissional. Tenho interesse em conhecer melhor seu perfil.",
  project:
    "Olá, Anderson! Encontrei seu portfólio e gostaria de conversar sobre um projeto de desenvolvimento de software.",
};

function createWhatsAppUrl(message: string) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
}

const contactAreas = [
  {
    number: "01",
    icon: Code2,
    title: "Desenvolvimento",
    description:
      "Aplicações web, interfaces, APIs e sistemas de negócio.",
  },
  {
    number: "02",
    icon: Workflow,
    title: "Tecnologia aplicada",
    description:
      "Integração entre software, processos e necessidades operacionais.",
  },
  {
    number: "03",
    icon: BriefcaseBusiness,
    title: "Oportunidades",
    description:
      "Atuação profissional em posições CLT, PJ e projetos freelance.",
  },
];

function ArrowIcon({ size = 14 }: { size?: number }) {
  return (
    <ArrowUpRight
      size={size}
      strokeWidth={2}
      color="currentColor"
      className="shrink-0 opacity-100"
      aria-hidden="true"
    />
  );
}

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative isolate overflow-hidden border-t border-white/[0.07] py-24 sm:py-32"
    >
      {/* Background lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-52 top-10 h-[400px] w-[400px] rounded-full bg-violet-600/[0.08] blur-[130px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-52 bottom-0 h-[380px] w-[380px] rounded-full bg-blue-500/[0.06] blur-[130px]"
      />

      <div className="container relative z-10">
        {/* Heading */}
        <div className="max-w-4xl">
          <div className="eyebrow">
            <span>Vamos conversar</span>
          </div>

          <p className="mt-7 font-mono text-[10px] uppercase tracking-[0.18em] text-white/35">
            Disponível para oportunidades e novos projetos
          </p>

          <h2
            id="contact-title"
            className="mt-5 text-4xl font-semibold leading-[1.05] tracking-[-0.06em] text-white sm:text-5xl lg:text-7xl"
          >
            Boas ideias começam
            <br />
            <span className="bg-gradient-to-r from-violet-300 via-purple-300 to-blue-300 bg-clip-text text-transparent">
              com uma conversa.
            </span>
          </h2>

          <p className="mt-7 max-w-2xl text-sm leading-7 text-white/50 sm:text-base sm:leading-8">
            Estou aberto a oportunidades profissionais e projetos de
            desenvolvimento. Se você procura alguém interessado em tecnologia,
            software e resolução de problemas reais, vamos conversar.
          </p>
        </div>

        {/* Main contact cards */}
        <div className="mt-14 grid gap-4 lg:grid-cols-2">
          {/* WhatsApp */}
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="group relative overflow-hidden rounded-2xl border border-violet-400/20 bg-gradient-to-br from-violet-500/[0.12] via-[#11121e] to-[#0c101c] p-6 sm:p-9"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-violet-500/[0.12] blur-[90px] transition-opacity duration-500 group-hover:opacity-150"
            />

            <div className="relative">
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-violet-300/20 bg-violet-400/10">
                  <MessageCircle
                    size={21}
                    strokeWidth={1.6}
                    className="text-violet-300"
                    aria-hidden="true"
                  />
                </div>

                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-violet-200/60">
                  01 / Contato direto
                </span>
              </div>

              <h3 className="mt-10 text-2xl font-semibold tracking-[-0.045em] text-white sm:text-3xl">
                Vamos falar pelo WhatsApp.
              </h3>

              <p className="mt-4 max-w-md text-sm leading-7 text-white/50">
                Escolha o assunto e inicie uma conversa diretamente comigo.
                A mensagem inicial já estará preparada.
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                <a
                  href={createWhatsAppUrl(whatsappMessages.hiring)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Conversar sobre oportunidade profissional pelo WhatsApp"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-violet-400 px-4 py-3 text-center text-xs font-semibold text-[#090914] transition-all duration-300 hover:-translate-y-1 hover:bg-violet-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#10111b]"
                >
                  Oportunidade profissional
                  <ArrowIcon />
                </a>

                <a
                  href={createWhatsAppUrl(whatsappMessages.project)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Conversar sobre projeto pelo WhatsApp"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-center text-xs font-medium text-white transition-all duration-300 hover:-translate-y-1 hover:border-violet-300/30 hover:bg-violet-300/[0.07] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#10111b]"
                >
                  Projeto ou software
                  <ArrowIcon />
                </a>
              </div>

              <p className="mt-5 font-mono text-[9px] uppercase tracking-[0.13em] text-white/30">
                Atendimento direto / WhatsApp
              </p>
            </div>
          </motion.article>

          {/* Email */}
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="group relative overflow-hidden rounded-2xl border border-white/[0.09] bg-[#10111b]/80 p-6 transition-colors duration-300 hover:border-blue-400/25 sm:p-9"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -right-16 h-64 w-64 rounded-full bg-blue-500/[0.08] blur-[90px]"
            />

            <div className="relative">
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-300/20 bg-blue-400/[0.08]">
                  <Mail
                    size={21}
                    strokeWidth={1.6}
                    className="text-blue-300"
                    aria-hidden="true"
                  />
                </div>

                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-blue-200/60">
                  02 / Comunicação
                </span>
              </div>

              <h3 className="mt-10 text-2xl font-semibold tracking-[-0.045em] text-white sm:text-3xl">
                Prefere conversar por e-mail?
              </h3>

              <p className="mt-4 max-w-md text-sm leading-7 text-white/50">
                Para propostas profissionais, processos seletivos,
                apresentações e conversas sobre desenvolvimento.
              </p>

              <a
                href={`mailto:${EMAIL}`}
                aria-label={`Enviar e-mail para ${EMAIL}`}
                className="mt-8 block rounded-xl border border-white/[0.09] bg-white/[0.035] p-5 transition-all duration-300 hover:border-blue-300/30 hover:bg-blue-300/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300"
              >
                <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-white/35">
                  E-mail profissional
                </span>

                <span className="mt-3 block break-all text-sm font-medium text-white sm:text-base">
                  {EMAIL}
                </span>

                <span className="mt-4 inline-flex items-center gap-2 text-xs text-blue-300">
                  Enviar mensagem
                  <ArrowIcon />
                </span>
              </a>

              <div className="mt-5 flex flex-wrap gap-2">
                {["CLT", "PJ", "Freelance"].map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-white/[0.08] px-3 py-1.5 font-mono text-[9px] uppercase tracking-wider text-white/40"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </motion.article>
        </div>

        {/* Areas */}
        <div className="mt-5 grid overflow-hidden rounded-2xl border border-white/[0.08] bg-[#10111b]/65 sm:grid-cols-3">
          {contactAreas.map((area, index) => {
            const Icon = area.icon;

            return (
              <div
                key={area.number}
                className={`p-6 sm:p-7 ${
                  index !== contactAreas.length - 1
                    ? "border-b border-white/[0.07] sm:border-b-0 sm:border-r"
                    : ""
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[9px] tracking-[0.15em] text-violet-300/65">
                    {area.number}
                  </span>

                  <Icon
                    size={17}
                    strokeWidth={1.5}
                    className="text-white/35"
                    aria-hidden="true"
                  />
                </div>

                <h4 className="mt-7 text-sm font-semibold text-white">
                  {area.title}
                </h4>

                <p className="mt-2 text-xs leading-6 text-white/40">
                  {area.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Closing */}
        <div className="mt-12 flex flex-col gap-6 border-t border-white/[0.08] pt-8 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-lg font-medium leading-8 tracking-[-0.025em] text-white/55 sm:text-xl">
              Tecnologia não começa pelo código.
              <br />
              <span className="text-white">
                Começa entendendo o que precisa ser resolvido.
              </span>
            </p>

            <p className="mt-3 text-xs text-white/35">
              Anderson Moz / Desenvolvedor Full Stack
            </p>
          </div>

          <a
            href="#projects"
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg border border-white/10 px-4 py-3 font-mono text-[9px] uppercase tracking-[0.14em] text-white/55 transition-all hover:border-violet-300/30 hover:text-violet-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300 sm:self-auto"
          >
            Explorar projetos
            <ArrowIcon size={13} />
          </a>
        </div>
      </div>
    </section>
  );
}
