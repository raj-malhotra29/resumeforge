'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { useResumeStore } from '@/store/resumeStore'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import Textarea from '@/components/ui/Textarea'
import Select from '@/components/ui/Select'
import { TEMPLATES, type TemplateId } from '@/types/resume'
import { 
  FileText, ArrowLeft, Save, Download, Eye, Trash2, Plus, X,
  User, Briefcase, GraduationCap, Code, Award, Globe, Folder
} from 'lucide-react'
import ResumePreview from '@/components/templates/ResumePreview'
import PDFDownloadButton from '@/components/pdf/PDFDownloadButton'

type TabType = 'personal' | 'summary' | 'experience' | 'education' | 'skills' | 'certifications' | 'languages' | 'projects'

export default function EditorPage() {
  const params = useParams()
  const router = useRouter()
  const supabase = createClient()
  const resumeId = params.id as string
  
  const { 
    resume, setResume, updatePersonalInfo, updateSummary, 
    addExperience, updateExperience, removeExperience,
    addEducation, updateEducation, removeEducation,
    addSkill, removeSkill,
    addCertification, updateCertification, removeCertification,
    addLanguage, updateLanguage, removeLanguage,
    addProject, updateProject, removeProject,
    setTemplate, setTitle, isSaving, setSaving
  } = useResumeStore()

  const [activeTab, setActiveTab] = useState<TabType>('personal')
  const [loading, setLoading] = useState(true)
  const [showPreview, setShowPreview] = useState(true)

  const tabs = [
    { id: 'personal', label: 'Personal Info', icon: User },
    { id: 'summary', label: 'Summary', icon: FileText },
    { id: 'experience', label: 'Experience', icon: Briefcase },
    { id: 'education', label: 'Education', icon: GraduationCap },
    { id: 'skills', label: 'Skills', icon: Code },
    { id: 'certifications', label: 'Certifications', icon: Award },
    { id: 'languages', label: 'Languages', icon: Globe },
    { id: 'projects', label: 'Projects', icon: Folder },
  ]

  useEffect(() => {
    const fetchResume = async () => {
      const { data, error } = await supabase
        .from('resumes')
        .select('*')
        .eq('id', resumeId)
        .single()

      if (!error && data) {
        setResume({
          id: data.id,
          userId: data.user_id,
          title: data.title,
          templateId: data.template_id,
          personalInfo: data.personal_info || {},
          summary: data.summary || '',
          experience: data.experience || [],
          education: data.education || [],
          skills: data.skills || [],
          certifications: data.certifications || [],
          languages: data.languages || [],
          projects: data.projects || [],
          createdAt: data.created_at,
          updatedAt: data.updated_at,
        })
      }
      setLoading(false)
    }
    fetchResume()
  }, [resumeId])

  const saveResume = async () => {
    if (!resume) return
    setSaving(true)

    const { error } = await supabase
      .from('resumes')
      .update({
        title: resume.title,
        template_id: resume.templateId,
        personal_info: resume.personalInfo,
        summary: resume.summary,
        experience: resume.experience,
        education: resume.education,
        skills: resume.skills,
        certifications: resume.certifications,
        languages: resume.languages,
        projects: resume.projects,
        updated_at: new Date().toISOString(),
      })
      .eq('id', resumeId)

    setSaving(false)
  }

  useEffect(() => {
    const interval = setInterval(() => {
      saveResume()
    }, 5000)
    return () => clearInterval(interval)
  }, [resume])

  const deleteResume = async () => {
    if (!confirm('Are you sure you want to delete this resume?')) return

    await supabase
      .from('resumes')
      .update({ is_deleted: true })
      .eq('id', resumeId)

    router.push('/dashboard')
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" onClick={() => router.push('/dashboard')}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <input
            type="text"
            value={resume?.title || ''}
            onChange={(e) => setTitle(e.target.value)}
            className="text-lg font-semibold bg-transparent border-none focus:outline-none focus:ring-0"
            placeholder="Resume Title"
          />
          {isSaving && <span className="text-sm text-slate-500">Saving...</span>}
        </div>

        <div className="flex items-center gap-2">
          <Select
            value={resume?.templateId || 'modern'}
            onChange={(e) => setTemplate(e.target.value as TemplateId)}
            options={TEMPLATES.map(t => ({ value: t.id, label: t.name }))}
            className="w-40"
          />
          <Button variant="outline" onClick={() => setShowPreview(!showPreview)}>
            <Eye className="w-4 h-4 mr-2" />
            {showPreview ? 'Hide' : 'Show'} Preview
          </Button>
          <Button variant="outline" onClick={saveResume}>
            <Save className="w-4 h-4 mr-2" />
            Save
          </Button>
          {resume && <PDFDownloadButton resume={resume} />}
          <Button variant="outline" onClick={deleteResume}>
            <Trash2 className="w-4 h-4 text-red-500" />
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Editor Panel */}
        <div className={`${showPreview ? 'w-1/2' : 'w-full'} border-r border-slate-200 overflow-y-auto`}>
          {/* Tabs */}
          <div className="bg-white border-b border-slate-200 sticky top-0 z-10">
            <div className="flex overflow-x-auto">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as TabType)}
                  className={`flex items-center gap-2 px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                    activeTab === tab.id
                      ? 'border-indigo-600 text-indigo-600'
                      : 'border-transparent text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {activeTab === 'personal' && resume && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold mb-4">Personal Information</h3>
                <Input
                  label="Full Name"
                  value={resume.personalInfo.fullName}
                  onChange={(e) => updatePersonalInfo('fullName', e.target.value)}
                  placeholder="John Doe"
                />
                <Input
                  label="Email"
                  type="email"
                  value={resume.personalInfo.email}
                  onChange={(e) => updatePersonalInfo('email', e.target.value)}
                  placeholder="john@example.com"
                />
                <Input
                  label="Phone"
                  type="tel"
                  value={resume.personalInfo.phone}
                  onChange={(e) => updatePersonalInfo('phone', e.target.value)}
                  placeholder="+1 (555) 123-4567"
                />
                <Input
                  label="Location"
                  value={resume.personalInfo.location}
                  onChange={(e) => updatePersonalInfo('location', e.target.value)}
                  placeholder="New York, NY"
                />
                <Input
                  label="LinkedIn URL"
                  value={resume.personalInfo.linkedIn}
                  onChange={(e) => updatePersonalInfo('linkedIn', e.target.value)}
                  placeholder="https://linkedin.com/in/johndoe"
                />
                <Input
                  label="Portfolio/Website"
                  value={resume.personalInfo.website}
                  onChange={(e) => updatePersonalInfo('website', e.target.value)}
                  placeholder="https://johndoe.com"
                />
              </div>
            )}

            {activeTab === 'summary' && resume && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold mb-4">Professional Summary</h3>
                <Textarea
                  value={resume.summary}
                  onChange={(e) => updateSummary(e.target.value)}
                  placeholder="Write a brief summary of your professional background, key skills, and career objectives..."
                  className="h-40"
                  maxLength={500}
                />
                <p className="text-sm text-slate-500">{resume.summary.length}/500 characters</p>
              </div>
            )}

            {activeTab === 'experience' && resume && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">Work Experience</h3>
                  <Button size="sm" onClick={addExperience}>
                    <Plus className="w-4 h-4 mr-1" />
                    Add
                  </Button>
                </div>
                {resume.experience.map((exp, index) => (
                  <div key={exp.id} className="p-4 bg-slate-50 rounded-lg space-y-4">
                    <div className="flex justify-between items-start">
                      <span className="text-sm text-slate-500">Experience {index + 1}</span>
                      <button onClick={() => removeExperience(exp.id)}>
                        <X className="w-4 h-4 text-red-500" />
                      </button>
                    </div>
                    <Input
                      label="Job Title"
                      value={exp.jobTitle}
                      onChange={(e) => updateExperience(exp.id, 'jobTitle', e.target.value)}
                      placeholder="Software Engineer"
                    />
                    <Input
                      label="Company"
                      value={exp.company}
                      onChange={(e) => updateExperience(exp.id, 'company', e.target.value)}
                      placeholder="Google"
                    />
                    <Input
                      label="Location"
                      value={exp.location}
                      onChange={(e) => updateExperience(exp.id, 'location', e.target.value)}
                      placeholder="Mountain View, CA"
                    />
                    <div className="grid grid-cols-2 gap-4">
                      <Input
                        label="Start Date"
                        value={exp.startDate}
                        onChange={(e) => updateExperience(exp.id, 'startDate', e.target.value)}
                        placeholder="Jan 2020"
                      />
                      <Input
                        label="End Date"
                        value={exp.endDate}
                        onChange={(e) => updateExperience(exp.id, 'endDate', e.target.value)}
                        placeholder="Present"
                        disabled={exp.isPresent}
                      />
                    </div>
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={exp.isPresent}
                        onChange={(e) => updateExperience(exp.id, 'isPresent', e.target.checked)}
                        className="rounded"
                      />
                      <span className="text-sm">Currently working here</span>
                    </label>
                    <Textarea
                      label="Description"
                      value={exp.description}
                      onChange={(e) => updateExperience(exp.id, 'description', e.target.value)}
                      placeholder="Describe your responsibilities and achievements..."
                      className="h-24"
                    />
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'education' && resume && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">Education</h3>
                  <Button size="sm" onClick={addEducation}>
                    <Plus className="w-4 h-4 mr-1" />
                    Add
                  </Button>
                </div>
                {resume.education.map((edu, index) => (
                  <div key={edu.id} className="p-4 bg-slate-50 rounded-lg space-y-4">
                    <div className="flex justify-between items-start">
                      <span className="text-sm text-slate-500">Education {index + 1}</span>
                      <button onClick={() => removeEducation(edu.id)}>
                        <X className="w-4 h-4 text-red-500" />
                      </button>
                    </div>
                    <Input
                      label="Degree/Certificate"
                      value={edu.degree}
                      onChange={(e) => updateEducation(edu.id, 'degree', e.target.value)}
                      placeholder="Bachelor of Science in Computer Science"
                    />
                    <Input
                      label="Institution"
                      value={edu.institution}
                      onChange={(e) => updateEducation(edu.id, 'institution', e.target.value)}
                      placeholder="MIT"
                    />
                    <Input
                      label="Location"
                      value={edu.location}
                      onChange={(e) => updateEducation(edu.id, 'location', e.target.value)}
                      placeholder="Cambridge, MA"
                    />
                    <Input
                      label="Graduation Date"
                      value={edu.graduationDate}
                      onChange={(e) => updateEducation(edu.id, 'graduationDate', e.target.value)}
                      placeholder="May 2020"
                    />
                    <Input
                      label="GPA (optional)"
                      value={edu.gpa}
                      onChange={(e) => updateEducation(edu.id, 'gpa', e.target.value)}
                      placeholder="3.8"
                    />
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'skills' && resume && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold mb-4">Skills</h3>
                <div className="flex gap-2">
                  <Input
                    placeholder="Add a skill..."
                    id="new-skill"
                    className="flex-1"
                  />
                  <Select
                    options={[
                      { value: 'technical', label: 'Technical' },
                      { value: 'soft', label: 'Soft Skill' },
                      { value: 'language', label: 'Language' },
                    ]}
                    id="skill-category"
                    className="w-32"
                  />
                  <Button 
                    onClick={() => {
                      const input = document.getElementById('new-skill') as HTMLInputElement
                      const select = document.getElementById('skill-category') as HTMLSelectElement
                      if (input.value) {
                        addSkill(input.value, select.value as any)
                        input.value = ''
                      }
                    }}
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {resume.skills.map((skill) => (
                    <span
                      key={skill.id}
                      className="inline-flex items-center gap-1 px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm"
                    >
                      {skill.name}
                      <span className="text-xs text-indigo-500">({skill.category})</span>
                      <button onClick={() => removeSkill(skill.id)}>
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'certifications' && resume && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">Certifications</h3>
                  <Button size="sm" onClick={addCertification}>
                    <Plus className="w-4 h-4 mr-1" />
                    Add
                  </Button>
                </div>
                {resume.certifications.map((cert, index) => (
                  <div key={cert.id} className="p-4 bg-slate-50 rounded-lg space-y-4">
                    <div className="flex justify-between items-start">
                      <span className="text-sm text-slate-500">Certification {index + 1}</span>
                      <button onClick={() => removeCertification(cert.id)}>
                        <X className="w-4 h-4 text-red-500" />
                      </button>
                    </div>
                    <Input
                      label="Certification Name"
                      value={cert.name}
                      onChange={(e) => updateCertification(cert.id, 'name', e.target.value)}
                      placeholder="AWS Solutions Architect"
                    />
                    <Input
                      label="Issuing Organization"
                      value={cert.issuer}
                      onChange={(e) => updateCertification(cert.id, 'issuer', e.target.value)}
                      placeholder="Amazon Web Services"
                    />
                    <Input
                      label="Date Obtained"
                      value={cert.dateObtained}
                      onChange={(e) => updateCertification(cert.id, 'dateObtained', e.target.value)}
                      placeholder="Jan 2023"
                    />
                    <Input
                      label="Credential URL (optional)"
                      value={cert.credentialUrl}
                      onChange={(e) => updateCertification(cert.id, 'credentialUrl', e.target.value)}
                      placeholder="https://..."
                    />
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'languages' && resume && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">Languages</h3>
                  <Button size="sm" onClick={addLanguage}>
                    <Plus className="w-4 h-4 mr-1" />
                    Add
                  </Button>
                </div>
                {resume.languages.map((lang, index) => (
                  <div key={lang.id} className="p-4 bg-slate-50 rounded-lg space-y-4">
                    <div className="flex justify-between items-start">
                      <span className="text-sm text-slate-500">Language {index + 1}</span>
                      <button onClick={() => removeLanguage(lang.id)}>
                        <X className="w-4 h-4 text-red-500" />
                      </button>
                    </div>
                    <Input
                      label="Language"
                      value={lang.language}
                      onChange={(e) => updateLanguage(lang.id, 'language', e.target.value)}
                      placeholder="English"
                    />
                    <Select
                      label="Proficiency"
                      value={lang.proficiency}
                      onChange={(e) => updateLanguage(lang.id, 'proficiency', e.target.value)}
                      options={[
                        { value: 'native', label: 'Native' },
                        { value: 'fluent', label: 'Fluent' },
                        { value: 'conversational', label: 'Conversational' },
                        { value: 'basic', label: 'Basic' },
                      ]}
                    />
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'projects' && resume && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">Projects</h3>
                  <Button size="sm" onClick={addProject}>
                    <Plus className="w-4 h-4 mr-1" />
                    Add
                  </Button>
                </div>
                {resume.projects.map((proj, index) => (
                  <div key={proj.id} className="p-4 bg-slate-50 rounded-lg space-y-4">
                    <div className="flex justify-between items-start">
                      <span className="text-sm text-slate-500">Project {index + 1}</span>
                      <button onClick={() => removeProject(proj.id)}>
                        <X className="w-4 h-4 text-red-500" />
                      </button>
                    </div>
                    <Input
                      label="Project Name"
                      value={proj.name}
                      onChange={(e) => updateProject(proj.id, 'name', e.target.value)}
                      placeholder="E-commerce Platform"
                    />
                    <Textarea
                      label="Description"
                      value={proj.description}
                      onChange={(e) => updateProject(proj.id, 'description', e.target.value)}
                      placeholder="Brief description of the project..."
                      className="h-20"
                    />
                    <Input
                      label="Technologies Used"
                      value={proj.technologies}
                      onChange={(e) => updateProject(proj.id, 'technologies', e.target.value)}
                      placeholder="React, Node.js, PostgreSQL"
                    />
                    <Input
                      label="Project Link (optional)"
                      value={proj.link}
                      onChange={(e) => updateProject(proj.id, 'link', e.target.value)}
                      placeholder="https://github.com/..."
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Preview Panel */}
        {showPreview && resume && (
          <div className="w-1/2 bg-slate-200 p-6 overflow-y-auto">
            <div className="bg-white shadow-xl rounded-lg overflow-hidden">
              <ResumePreview resume={resume} />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}