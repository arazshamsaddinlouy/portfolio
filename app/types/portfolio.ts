export type ProjectTone = "forest" | "bronze" | "slate";

export interface NavigationItem {
  id: string;
  label: string;
}

export interface ExternalLink {
  label: string;
  href: string;
}

export interface Metric {
  value: string;
  lines: string[];
}

export interface Signal {
  label: string;
  value: string;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  summary: string;
  achievements: string[];
  technologies: string[];
}

export interface Project {
  number: string;
  name: string;
  type: string;
  description: string;
  technologies: string[];
  image: string;
  url: string;
  tone: ProjectTone;
}

export interface Principle {
  number: string;
  title: string;
  description: string;
}

export interface OpenSourceProject {
  name: string;
  icon: string;
  category: string;
  description: string;
  accent?: boolean;
  links: ExternalLink[];
}

export interface Education {
  period: string;
  degree: string;
  field: string;
  university: string;
  url: string;
}

export interface PortfolioProfile {
  name: string;
  role: string;
  location: string;
  timezone: string;
  email: string;
  portrait: string;
  socialLinks: ExternalLink[];
}
