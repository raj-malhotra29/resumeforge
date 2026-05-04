export interface PersonalInfo {
  fullName: string
  email: string
  phone: string
  location: string
  linkedIn: string
  website: string
  photoUrl: string
}

export interface Experience {
  id: string
  jobTitle: string
  company: string
  location: string
  startDate: string
  endDate: string
  isPresent: boolean
  description: string
}

export interface Education {
  id: string
  degree: string
  institution: string
  location: string
  graduationDate: string
  gpa: string
  coursework: string
}

export interface Skill {
  id: string
  name: string
  category: 'technical' | 'soft' | 'language'
}

export interface Certification {
  id: string
  name: string
  issuer: string
  dateObtained: string
  expirationDate: string
  credentialUrl: string
}

export interface Language {
  id: string
  language: string
  proficiency: 'native' | 'fluent' | 'conversational' | 'basic'
}

export interface Project {
  id: string
  name: string
  description: string
  technologies: string
  link: string
}

export interface Resume {
  id: string
  userId: string
  title: string
  templateId: string
  personalInfo: PersonalInfo
  summary: string
  experience: Experience[]
  education: Education[]
  skills: Skill[]
  certifications: Certification[]
  languages: Language[]
  projects: Project[]
  createdAt: string
  updatedAt: string
}

export type TemplateId = 
  | 'classic'
  | 'modern'
  | 'minimal'
  | 'executive'
  | 'creative'
  | 'technical'
  | 'chronological'
  | 'skills-first'

export const TEMPLATES: { id: TemplateId; name: string; description: string }[] = [
  { id: 'classic', name: 'Classic', description: 'Traditional top-down layout, ideal for corporate roles' },
  { id: 'modern', name: 'Modern', description: 'Clean design with sidebar, perfect for tech roles' },
  { id: 'minimal', name: 'Minimal', description: 'Simple white space, great for startups and design' },
  { id: 'executive', name: 'Executive', description: 'Two-column compact, for senior positions' },
  { id: 'creative', name: 'Creative', description: 'Bold accent colors, for design and marketing' },
  { id: 'technical', name: 'Technical', description: 'Skills-first format, for software engineers' },
  { id: 'chronological', name: 'Chronological', description: 'Work history focused, for traditional careers' },
  { id: 'skills-first', name: 'Skills First', description: 'Skills prominently displayed, for career changers' },
]

export const defaultResume: Omit<Resume, 'id' | 'userId' | 'createdAt' | 'updatedAt'> = {
  title: 'My Resume',
  templateId: 'modern',
  personalInfo: {
    fullName: '',
    email: '',
    phone: '',
    location: '',
    linkedIn: '',
    website: '',
    photoUrl: '',
  },
  summary: '',
  experience: [],
  education: [],
  skills: [],
  certifications: [],
  languages: [],
  projects: [],
}