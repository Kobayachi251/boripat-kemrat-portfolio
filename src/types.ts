export interface Skill {
  name: string;
  category: 'frontend' | 'backend' | 'design' | 'business';
  level: number; // 1-100
  icon: string;
  description: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription?: string;
  bullets: string[];
  tech: string[];
  year: string;
  satisfaction?: string;
  githubUrl?: string;
  demoUrl?: string;
  type: 'senior-project' | 'web-app' | 'media';
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  type: string;
  bullets: string[];
  skillsGained: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  year: string;
  gpa: string;
  location: string;
  details: string[];
}
