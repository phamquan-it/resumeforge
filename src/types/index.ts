// src/types.ts (thêm export nếu cần)
export * from '../utils/personalInfoStorage';
// ==================== TYPES ====================
export interface PersonalInfo {
  fullName: string;
  title: string;
  email: string;
  phone: string;
  address: string;
  website?: string;
  linkedin?: string;
  github?: string;
  avatar?: string;
  birthdate?: string;
  gender?: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  description?: string;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  description: string;
  achievements?: string[];
}

export interface Skill {
  id: string;
  name: string;
  level?: number;
  category?: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  link?: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  expiryDate?: string;
  credentialId?: string;
  url?: string;
}

export interface Language {
  id: string;
  name: string;
  level: 'Sơ cấp' | 'Trung cấp' | 'Cao cấp' | 'Thành thạo' | 'Bản ngữ';
  certificate?: string;
  score?: string;
}

export interface Hobby {
  id: string;
  name: string;
  icon?: string;
  description?: string;
}

export interface Award {
  id: string;
  name: string;
  organizer: string;
  year: string;
  description?: string;
}


export type LanguageE = 'vi' | 'en';

export interface CVData {
  personalInfo: PersonalInfo;
  summary: string;
  objective: string;
  education: Education[];
  experience: Experience[];
  skills: Skill[];
  projects: Project[];
  certifications: Certification[]; // Mới
  awards: Award[]; // Danh hiệu & giải thưởng
  languages: Language[]; // Mới
  hobbies: Hobby[]; // Mới
  selectedLanguage?: LanguageE;
}

// ==================== JOB PROFILES ====================
export interface JobProfile {
  id: string;
  title: string;
  technologies: string[];
  keywords: string[];
  description: string;
  requiredSkills: string[];
  experienceLevel: 'Junior' | 'Mid' | 'Senior';
  icon: string;
}


