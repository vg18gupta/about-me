export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  url: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  stack: string[];
  url?: string;
  github?: string;
  blog?: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface WorkExperience {
  id: string;
  company: string;
  role: string;
  period: string;
  type: 'current' | 'past';
  highlights: string[];
  stack: string[];
}
