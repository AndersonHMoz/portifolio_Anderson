import type { Project } from "@/types/project";

export const projects: Project[] = [
  {
    title: "Orbitix ERP",
    slug: "orbitix-erp",
    featured: true,
    status: "Em desenvolvimento",
    category: "Enterprise Resource Planning",
    year: "2026",

    description:
      "Plataforma ERP desenvolvida para centralizar processos empresariais, gestão comercial e operações administrativas. Construída com PHP e PostgreSQL, possui estrutura modular, autenticação, controle de acesso e funcionalidades voltadas à gestão integrada do negócio.",

    image: "/images/projects/orbitix-login.png",

    technologies: [
      "PHP 8.4",
      "PostgreSQL 18",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Composer",
      "PSR-4",
      "PHPUnit",
      "Dompdf",
      "PHPDotenv",
      "Nginx",
    ],

    details: {
      architecture:
        "Aplicação estruturada em PHP com organização modular, autoload PSR-4, separação de responsabilidades, controladores, serviços e componentes de acesso a dados.",

      backend:
        "PHP 8.4, Composer e integração com PostgreSQL. Implementação de autenticação, regras de negócio, gerenciamento de usuários, permissões e geração de documentos.",

      database:
        "PostgreSQL 18 com estrutura relacional, organização de tabelas, relacionamentos, persistência de dados e separação lógica de módulos.",

      highlights: [
        "Plataforma ERP com identidade Orbitix",
        "Arquitetura modular em PHP",
        "Autoload e organização PSR-4",
        "Autenticação e controle de acesso",
        "Gerenciamento de usuários e permissões",
        "Gestão de clientes e produtos",
        "Gestão de pedidos e orçamentos",
        "Geração de documentos PDF",
        "Integração com PostgreSQL",
        "Configuração por variáveis de ambiente",
        "Ambiente de execução com Nginx e PHP-CGI",
        "Estrutura preparada para evolução dos módulos",
      ],
    },
  },
];

export const featuredProjects = projects.filter(
  (project) => project.featured,
);
