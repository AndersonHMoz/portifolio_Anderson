
export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  skills: string[];
  featured?: boolean;
}

export const skillGroups: SkillGroup[] = [
  {
    id: "development",
    title: "Desenvolvimento de Software",
    description:
      "Construção de aplicações web, interfaces modernas e funcionalidades para sistemas digitais.",
    skills: [
      "TypeScript",
      "JavaScript",
      "React",
      "Next.js",
      "PHP",
      "Node.js",
      "HTML5",
      "CSS3",
    ],
    featured: true,
  },
  {
    id: "backend",
    title: "Backend & Integrações",
    description:
      "Desenvolvimento de funcionalidades, serviços, APIs e regras de negócio para aplicações.",
    skills: [
      "PHP",
      "Node.js",
      "APIs REST",
      "MVC",
      "Autenticação",
      "Regras de negócio",
      "Integrações",
      "Composer",
    ],
    featured: true,
  },
  {
    id: "data",
    title: "Banco de Dados",
    description:
      "Organização, consulta e persistência de dados em aplicações e sistemas de negócio.",
    skills: [
      "PostgreSQL",
      "SQL",
      "Supabase",
      "Modelagem de dados",
      "Relacionamentos",
      "Migrations",
    ],
    featured: true,
  },
  {
    id: "frontend",
    title: "Frontend & Interfaces",
    description:
      "Desenvolvimento de interfaces responsivas, componentes reutilizáveis e experiências digitais.",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
      "Design responsivo",
      "Acessibilidade",
    ],
  },
  {
    id: "engineering",
    title: "Engenharia de Software",
    description:
      "Práticas de organização, manutenção, versionamento e evolução de projetos de software.",
    skills: [
      "Git",
      "GitHub",
      "Clean Code",
      "SOLID",
      "PSR-4",
      "Composer",
      "Troubleshooting",
      "Organização de código",
    ],
  },
  {
    id: "infrastructure",
    title: "Infraestrutura & Operações de TI",
    description:
      "Experiência prática com suporte técnico, manutenção de ambientes e infraestrutura tecnológica.",
    skills: [
      "Windows",
      "Linux",
      "Redes de computadores",
      "Hardware",
      "Suporte técnico",
      "Infraestrutura",
      "Sistemas hospitalares",
      "Tasy",
      "MV",
    ],
  },
];

export const coreSkills = [
  "Next.js",
  "TypeScript",
  "React",
  "PHP",
  "Node.js",
  "PostgreSQL",
];

export const engineeringSkills = [
  "APIs REST",
  "Modelagem de dados",
  "Git",
  "GitHub",
  "Clean Code",
  "SOLID",
  "PSR-4",
  "Troubleshooting",
];

export const infrastructureSkills = [
  "Linux",
  "Windows",
  "Redes",
  "Suporte técnico",
  "Infraestrutura de TI",
  "Tasy",
  "MV",
];
