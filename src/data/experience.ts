
export interface Experience {
  id: string;
  period: string;
  role: string;
  company: string;
  type: "professional" | "independent";
  description: string;
  responsibilities: string[];
  technologies: string[];
  featured?: boolean;
}

export const experiences: Experience[] = [
  {
    id: "independent-development",
    period: "2024 — Atual",
    role: "Desenvolvedor Full Stack",
    company: "Projetos independentes",
    type: "independent",
    description:
      "Desenvolvimento independente de aplicações web e sistemas de negócio, trabalhando na construção de interfaces, funcionalidades, integrações e estruturas de dados.",
    responsibilities: [
      "Desenvolvimento de aplicações com Next.js e React.",
      "Implementação de funcionalidades e APIs utilizando PHP e Node.js.",
      "Modelagem e integração com bancos de dados relacionais.",
      "Versionamento e organização de projetos com Git e GitHub.",
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "JavaScript",
      "PHP",
      "Node.js",
      "PostgreSQL",
      "Git",
    ],
    featured: true,
  },
  {
    id: "instituto-oncologia",
    period: "Out/2024 — Dez/2024",
    role: "Técnico em Sistemas",
    company: "Instituto de Oncologia e Hematologia Maringá Ltda.",
    type: "professional",
    description:
      "Atuação com suporte e análise de sistemas em ambiente hospitalar, auxiliando na identificação de problemas, atendimento de chamados e manutenção da continuidade operacional.",
    responsibilities: [
      "Análise e suporte ao sistema hospitalar MV.",
      "Atendimento e acompanhamento de chamados técnicos.",
      "Identificação de falhas e apoio na resolução de problemas.",
      "Suporte aos usuários e às rotinas dos sistemas.",
    ],
    technologies: [
      "Sistema MV",
      "Suporte a sistemas",
      "Atendimento técnico",
      "Troubleshooting",
    ],
    featured: true,
  },
  {
    id: "hospital-memorial",
    period: "Set/2022 — Fev/2024",
    role: "Técnico de Informática",
    company: "Hospital Memorial UNINGÁ",
    type: "professional",
    description:
      "Atuação em suporte técnico e infraestrutura de TI em ambiente hospitalar, com atendimento aos usuários, manutenção de equipamentos, suporte ao sistema Tasy e atividades relacionadas à Engenharia Clínica.",
    responsibilities: [
      "Suporte remoto a médicos, enfermeiros, diretoria e demais usuários.",
      "Manutenção de computadores, equipamentos e redes.",
      "Suporte e acompanhamento de rotinas no sistema Tasy.",
      "Apoio às atividades de Engenharia Clínica.",
      "Organização de documentação e acompanhamento de manutenções preventivas e corretivas de equipamentos hospitalares.",
    ],
    technologies: [
      "Tasy",
      "Infraestrutura de TI",
      "Redes",
      "Windows",
      "Suporte técnico",
      "Engenharia Clínica",
    ],
    featured: true,
  },
];

export const featuredExperiences = experiences.filter(
  (experience) => experience.featured,
);

export const professionalExperiences = experiences.filter(
  (experience) => experience.type === "professional",
);

export const independentExperiences = experiences.filter(
  (experience) => experience.type === "independent",
);
