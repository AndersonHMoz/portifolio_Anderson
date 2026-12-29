export interface ProjectDetails {
  architecture: string;
  backend: string;
  database: string;
  highlights: string[];
}

export interface Project {
  title: string;
  slug: string;
  description: string;
  technologies: string[];
  category: string;
  featured?: boolean;
  status?: string;
  year?: string;
  image?: string;
  details?: ProjectDetails;
}
