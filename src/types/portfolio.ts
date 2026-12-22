export interface SocialLinks {
  github: string;
  leetcode: string;
  linkedin: string;
  email: string;
}

export interface PersonalInfo {
  name: string;
  logoText: string;
  greeting: string;
  rolesLine: string;
  roles: string[];
  heroHeadline: string;
  heroSubtext: string;
  tagline: string;
  location: string;
  resumeUrl: string;
  resumeDownloadFilename: string;
  socials: SocialLinks;
}

export interface HighlightStat {
  id: string;
  value: string;
  label: string;
  detail: string;
  icon: 'award' | 'code' | 'trophy' | 'server';
}

export interface SkillItem {
  name: string;
  iconKey: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  accent: 'red' | 'crimson';
  skills: SkillItem[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  type: string;
  responsibilities: string[];
  technologies: string[];
  githubUrl?: string;
  githubLabel?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  shortDescription: string;
  category: string;
  releaseTag: string;
  theme: 'assurefi' | 'journalapp';
  technologies: string[];
  description: string[];
  githubUrl: string | null;
  liveDemoUrl: string | null;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period?: string;
  scoreLabel: string;
  scoreValue: string;
  accent: 'red' | 'crimson';
}

export interface AchievementItem {
  id: string;
  title: string;
  description: string;
  icon: 'trophy' | 'code' | 'rocket';
}

export interface CertificationItem {
  id: string;
  issuer: string;
  title: string;
  icon: 'cpu' | 'cloud' | 'database';
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface ContactFormPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface BackendApiEnvelope<T = unknown> {
  success: boolean;
  message: string;
  timestamp?: string;
  data?: T;
  errors?: Record<string, string>;
}

export interface ContactSubmitResult {
  success: boolean;
  message: string;
  statusCode?: number;
  fieldErrors?: Record<string, string>;
}
