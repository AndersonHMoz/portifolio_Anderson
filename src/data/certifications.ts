
export interface Certification {
  id: string;
  title: string;
  institution: string;
  period: string;
  duration?: string;
  category: CertificationCategory;
  description: string;
  skills: string[];
  featured?: boolean;
  credentialUrl?: string;
}

export type CertificationCategory =
  | "Desenvolvimento"
  | "Infraestrutura"
  | "Cloud"
  | "Gestão de TI"
  | "Desenvolvimento profissional"
  | "Formação complementar";

export const certifications: Certification[] = [
  {
    id: "programacao-web",
    title: "Programação e Desenvolvimento Web",
    institution: "Alura",
    period: "2023 — 2025",
    duration: "68h",
    category: "Desenvolvimento",
    description:
      "Estudos em lógica de programação, desenvolvimento web e fundamentos de aplicações, trabalhando com HTML, CSS, JavaScript, Git e GitHub.",
    skills: [
      "JavaScript",
      "Lógica de programação",
      "HTML",
      "CSS",
      "Git",
      "GitHub",
    ],
    featured: true,
  },
  {
    id: "rocketseat-development",
    title: "Desenvolvimento de Software",
    institution: "Rocketseat",
    period: "2024 — 2025",
    category: "Desenvolvimento",
    description:
      "Formação complementar e estudos práticos em desenvolvimento de software, com contato com linguagens, frameworks, boas práticas e construção de aplicações.",
    skills: [
      "C#",
      "Java",
      "PHP",
      "Node.js",
      "React",
      "Clean Code",
    ],
    featured: true,
  },
  {
    id: "redes-computadores",
    title: "Redes de Computadores",
    institution: "Alura",
    period: "2022",
    duration: "41h",
    category: "Infraestrutura",
    description:
      "Estudos sobre fundamentos de redes de computadores, comunicação entre dispositivos, protocolos e infraestrutura de conectividade.",
    skills: [
      "Redes de computadores",
      "TCP/IP",
      "Infraestrutura",
      "Protocolos de rede",
    ],
    featured: true,
  },
  {
    id: "gestao-servicos-ti",
    title: "Gestão de Serviços de TI",
    institution: "Alura",
    period: "2022 — 2023",
    duration: "36h",
    category: "Gestão de TI",
    description:
      "Estudos relacionados à organização, gestão e qualidade dos serviços de tecnologia da informação.",
    skills: [
      "Gestão de serviços",
      "Processos de TI",
      "Qualidade",
      "Governança",
    ],
    featured: true,
  },
  {
    id: "linux-lpi",
    title: "Linux e Preparatório LPI Essentials",
    institution: "Alura",
    period: "2022",
    duration: "16h",
    category: "Infraestrutura",
    description:
      "Estudos sobre utilização do terminal Linux, comandos, administração básica e fundamentos relacionados ao conteúdo preparatório LPI Essentials.",
    skills: [
      "Linux",
      "Terminal",
      "Shell",
      "Sistemas operacionais",
    ],
  },
  {
    id: "azure-az900",
    title: "Microsoft Azure Fundamentals — Parte 1",
    institution: "Alura",
    period: "2023",
    duration: "8h",
    category: "Cloud",
    description:
      "Estudos introdutórios sobre computação em nuvem e os fundamentos da plataforma Microsoft Azure, relacionados à preparação AZ-900.",
    skills: [
      "Microsoft Azure",
      "Cloud Computing",
      "Infraestrutura em nuvem",
    ],
  },
  {
    id: "comunicacao-assertiva",
    title: "Comunicação Assertiva",
    institution: "Rocketseat",
    period: "2024 — 2025",
    category: "Desenvolvimento profissional",
    description:
      "Desenvolvimento de habilidades de comunicação para colaboração, alinhamento de expectativas e relacionamento profissional.",
    skills: [
      "Comunicação",
      "Colaboração",
      "Relacionamento profissional",
    ],
  },
  {
    id: "metodologias-ageis",
    title: "Metodologias Ágeis",
    institution: "Rocketseat",
    period: "2024 — 2025",
    category: "Desenvolvimento profissional",
    description:
      "Estudos sobre práticas e conceitos de metodologias ágeis aplicadas à organização e ao desenvolvimento de projetos.",
    skills: [
      "Metodologias ágeis",
      "Organização",
      "Planejamento",
      "Trabalho em equipe",
    ],
  },
  {
    id: "gestao-empresarial",
    title: "Gestão Empresarial",
    institution: "Visual Informática",
    period: "2019",
    duration: "144h",
    category: "Formação complementar",
    description:
      "Formação complementar em fundamentos de gestão empresarial e utilização de ferramentas informatizadas para atividades administrativas.",
    skills: [
      "Gestão empresarial",
      "Informática",
      "Processos administrativos",
    ],
  },
];

export const featuredCertifications = certifications.filter(
  (certification) => certification.featured,
);

export const certificationCategories = [
  "Desenvolvimento",
  "Infraestrutura",
  "Cloud",
  "Gestão de TI",
  "Desenvolvimento profissional",
  "Formação complementar",
] as const;

export const certificationStats = {
  total: certifications.length,
  featured: featuredCertifications.length,
  institutions: [
    "Alura",
    "Rocketseat",
    "Visual Informática",
  ],
};
