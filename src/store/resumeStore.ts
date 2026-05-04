'use client'

import { create } from 'zustand'
import { Resume, defaultResume, type TemplateId } from '@/types/resume'

interface ResumeState {
  resume: Resume | null
  isLoading: boolean
  isSaving: boolean
  lastSaved: Date | null
  
  setResume: (resume: Resume) => void
  updatePersonalInfo: (field: string, value: string) => void
  updateSummary: (value: string) => void
  addExperience: () => void
  updateExperience: (id: string, field: string, value: string | boolean) => void
  removeExperience: (id: string) => void
  addEducation: () => void
  updateEducation: (id: string, field: string, value: string) => void
  removeEducation: (id: string) => void
  addSkill: (name: string, category: 'technical' | 'soft' | 'language') => void
  removeSkill: (id: string) => void
  addCertification: () => void
  updateCertification: (id: string, field: string, value: string) => void
  removeCertification: (id: string) => void
  addLanguage: () => void
  updateLanguage: (id: string, field: string, value: string) => void
  removeLanguage: (id: string) => void
  addProject: () => void
  updateProject: (id: string, field: string, value: string) => void
  removeProject: (id: string) => void
  setTemplate: (templateId: TemplateId) => void
  setTitle: (title: string) => void
  setLoading: (loading: boolean) => void
  setSaving: (saving: boolean) => void
  setLastSaved: (date: Date) => void
  resetResume: () => void
}

const generateId = () => Math.random().toString(36).substring(2, 15)

export const useResumeStore = create<ResumeState>((set) => ({
  resume: null,
  isLoading: false,
  isSaving: false,
  lastSaved: null,

  setResume: (resume) => set({ resume }),

  updatePersonalInfo: (field, value) =>
    set((state) => ({
      resume: state.resume
        ? {
            ...state.resume,
            personalInfo: { ...state.resume.personalInfo, [field]: value },
          }
        : null,
    })),

  updateSummary: (value) =>
    set((state) => ({
      resume: state.resume
        ? { ...state.resume, summary: value }
        : null,
    })),

  addExperience: () =>
    set((state) => ({
      resume: state.resume
        ? {
            ...state.resume,
            experience: [
              ...state.resume.experience,
              {
                id: generateId(),
                jobTitle: '',
                company: '',
                location: '',
                startDate: '',
                endDate: '',
                isPresent: false,
                description: '',
              },
            ],
          }
        : null,
    })),

  updateExperience: (id, field, value) =>
    set((state) => ({
      resume: state.resume
        ? {
            ...state.resume,
            experience: state.resume.experience.map((exp) =>
              exp.id === id ? { ...exp, [field]: value } : exp
            ),
          }
        : null,
    })),

  removeExperience: (id) =>
    set((state) => ({
      resume: state.resume
        ? {
            ...state.resume,
            experience: state.resume.experience.filter((exp) => exp.id !== id),
          }
        : null,
    })),

  addEducation: () =>
    set((state) => ({
      resume: state.resume
        ? {
            ...state.resume,
            education: [
              ...state.resume.education,
              {
                id: generateId(),
                degree: '',
                institution: '',
                location: '',
                graduationDate: '',
                gpa: '',
                coursework: '',
              },
            ],
          }
        : null,
    })),

  updateEducation: (id, field, value) =>
    set((state) => ({
      resume: state.resume
        ? {
            ...state.resume,
            education: state.resume.education.map((edu) =>
              edu.id === id ? { ...edu, [field]: value } : edu
            ),
          }
        : null,
    })),

  removeEducation: (id) =>
    set((state) => ({
      resume: state.resume
        ? {
            ...state.resume,
            education: state.resume.education.filter((edu) => edu.id !== id),
          }
        : null,
    })),

  addSkill: (name, category) =>
    set((state) => ({
      resume: state.resume
        ? {
            ...state.resume,
            skills: [
              ...state.resume.skills,
              { id: generateId(), name, category },
            ],
          }
        : null,
    })),

  removeSkill: (id) =>
    set((state) => ({
      resume: state.resume
        ? {
            ...state.resume,
            skills: state.resume.skills.filter((skill) => skill.id !== id),
          }
        : null,
    })),

  addCertification: () =>
    set((state) => ({
      resume: state.resume
        ? {
            ...state.resume,
            certifications: [
              ...state.resume.certifications,
              {
                id: generateId(),
                name: '',
                issuer: '',
                dateObtained: '',
                expirationDate: '',
                credentialUrl: '',
              },
            ],
          }
        : null,
    })),

  updateCertification: (id, field, value) =>
    set((state) => ({
      resume: state.resume
        ? {
            ...state.resume,
            certifications: state.resume.certifications.map((cert) =>
              cert.id === id ? { ...cert, [field]: value } : cert
            ),
          }
        : null,
    })),

  removeCertification: (id) =>
    set((state) => ({
      resume: state.resume
        ? {
            ...state.resume,
            certifications: state.resume.certifications.filter((cert) => cert.id !== id),
          }
        : null,
    })),

  addLanguage: () =>
    set((state) => ({
      resume: state.resume
        ? {
            ...state.resume,
            languages: [
              ...state.resume.languages,
              { id: generateId(), language: '', proficiency: 'conversational' },
            ],
          }
        : null,
    })),

  updateLanguage: (id, field, value) =>
    set((state) => ({
      resume: state.resume
        ? {
            ...state.resume,
            languages: state.resume.languages.map((lang) =>
              lang.id === id ? { ...lang, [field]: value } : lang
            ),
          }
        : null,
    })),

  removeLanguage: (id) =>
    set((state) => ({
      resume: state.resume
        ? {
            ...state.resume,
            languages: state.resume.languages.filter((lang) => lang.id !== id),
          }
        : null,
    })),

  addProject: () =>
    set((state) => ({
      resume: state.resume
        ? {
            ...state.resume,
            projects: [
              ...state.resume.projects,
              {
                id: generateId(),
                name: '',
                description: '',
                technologies: '',
                link: '',
              },
            ],
          }
        : null,
    })),

  updateProject: (id, field, value) =>
    set((state) => ({
      resume: state.resume
        ? {
            ...state.resume,
            projects: state.resume.projects.map((proj) =>
              proj.id === id ? { ...proj, [field]: value } : proj
            ),
          }
        : null,
    })),

  removeProject: (id) =>
    set((state) => ({
      resume: state.resume
        ? {
            ...state.resume,
            projects: state.resume.projects.filter((proj) => proj.id !== id),
          }
        : null,
    })),

  setTemplate: (templateId) =>
    set((state) => ({
      resume: state.resume
        ? { ...state.resume, templateId }
        : null,
    })),

  setTitle: (title) =>
    set((state) => ({
      resume: state.resume
        ? { ...state.resume, title }
        : null,
    })),

  setLoading: (isLoading) => set({ isLoading }),
  setSaving: (isSaving) => set({ isSaving }),
  setLastSaved: (lastSaved) => set({ lastSaved }),
  
  resetResume: () =>
    set({
      resume: {
        ...defaultResume,
        id: generateId(),
        userId: '',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    }),
}))