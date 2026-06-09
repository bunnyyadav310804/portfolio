export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  bullets: string[];
  patent?: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
}

export interface Skill {
  name: string;
  category: 'programming' | 'frontend' | 'backend' | 'database' | 'tools' | 'core';
  level: number; // 0-100 indicating confidence/experience
  yearsOfExp?: string;
}

export interface Education {
  institution: string;
  degree: string;
  period: string;
  score: string;
  details?: string[];
  isHighlight?: boolean;
}

export interface Certification {
  name: string;
  issuer: string;
  category: 'Cisco' | 'Python' | 'Data Science' | 'AI & Analytics';
  date?: string;
}

export interface Achievement {
  title: string;
  details: string;
  iconName: string;
}
