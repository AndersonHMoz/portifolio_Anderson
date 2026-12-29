
import type { PortfolioData } from "@/types/portfolio";

export const portfolio: PortfolioData = {
  profile: {
    name: "Anderson Henrique Moz",
    role: "Desenvolvedor Full Stack",
    location: "Paiçandu e Maringá, Paraná, Brasil",
    description:
      "Desenvolvedor Full Stack e acadêmico de Análise e Desenvolvimento de Sistemas. Atua no desenvolvimento de aplicações web, sistemas de negócio e integrações, combinando conhecimentos em Next.js, React, TypeScript, PHP, Node.js e PostgreSQL com experiência prática em suporte técnico e infraestrutura de TI.",
    availability: "CLT · PJ · Freelance",
    email: "andersonmoz2018@outlook.com",
    github: "https://github.com/AndersonHMoz",
    linkedin: "https://www.linkedin.com/in/anderson-moz/",
  },

  metrics: [
    {
      value: "Full Stack",
      label: "Desenvolvimento",
    },
    {
      value: "Next.js",
      label: "Stack principal",
    },
    {
      value: "ADS",
      label: "Graduação em andamento",
    },
    {
      value: "2027",
      label: "Conclusão prevista",
    },
  ],

  social: [
    {
      label: "GitHub",
      href: "https://github.com/AndersonHMoz",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/anderson-moz/",
    },
  ],
};
