
import type { MetadataRoute } from "next";

const BASE_URL = "https://www.codemoz.com.br";

const ROUTES = {
  home: "/",
  projects: "/projetos",
  orbitix: "/projetos/orbitix-erp",
};

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: `${BASE_URL}${ROUTES.home}`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${BASE_URL}${ROUTES.projects}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}${ROUTES.orbitix}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
