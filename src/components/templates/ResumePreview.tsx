'use client'

import { Resume, type TemplateId } from '@/types/resume'

interface ResumePreviewProps {
  resume: Resume
}

export default function ResumePreview({ resume }: ResumePreviewProps) {
  const template = resume.templateId || 'modern'

  const renderTemplate = () => {
    switch (template) {
      case 'classic':
        return <ClassicTemplate resume={resume} />
      case 'modern':
        return <ModernTemplate resume={resume} />
      case 'minimal':
        return <MinimalTemplate resume={resume} />
      case 'executive':
        return <ExecutiveTemplate resume={resume} />
      case 'creative':
        return <CreativeTemplate resume={resume} />
      case 'technical':
        return <TechnicalTemplate resume={resume} />
      case 'chronological':
        return <ChronologicalTemplate resume={resume} />
      case 'skills-first':
        return <SkillsFirstTemplate resume={resume} />
      default:
        return <ModernTemplate resume={resume} />
    }
  }

  return (
    <div className="aspect-[210/297] w-full bg-white">
      {renderTemplate()}
    </div>
  )
}

// Template Components
function ClassicTemplate({ resume }: { resume: Resume }) {
  return (
    <div className="p-8 h-full text-sm">
      <div className="text-center border-b-2 border-slate-800 pb-4 mb-4">
        <h1 className="text-2xl font-bold text-slate-900 uppercase tracking-wide">
          {resume.personalInfo.fullName || 'Your Name'}
        </h1>
        <div className="mt-2 text-slate-600 text-xs">
          {resume.personalInfo.email && <span>{resume.personalInfo.email}</span>}
          {resume.personalInfo.phone && <span> | {resume.personalInfo.phone}</span>}
          {resume.personalInfo.location && <span> | {resume.personalInfo.location}</span>}
        </div>
        {(resume.personalInfo.linkedIn || resume.personalInfo.website) && (
          <div className="text-slate-600 text-xs mt-1">
            {resume.personalInfo.linkedIn && <span>{resume.personalInfo.linkedIn}</span>}
            {resume.personalInfo.website && <span> | {resume.personalInfo.website}</span>}
          </div>
        )}
      </div>

      {resume.summary && (
        <div className="mb-4">
          <h2 className="text-lg font-bold text-slate-800 border-b border-slate-300 pb-1 mb-2">
            PROFESSIONAL SUMMARY
          </h2>
          <p className="text-slate-700 text-xs leading-relaxed">{resume.summary}</p>
        </div>
      )}

      {resume.experience.length > 0 && (
        <div className="mb-4">
          <h2 className="text-lg font-bold text-slate-800 border-b border-slate-300 pb-1 mb-2">
            WORK EXPERIENCE
          </h2>
          {resume.experience.map((exp) => (
            <div key={exp.id} className="mb-3">
              <div className="flex justify-between items-baseline">
                <span className="font-bold text-slate-900">{exp.jobTitle}</span>
                <span className="text-slate-600 text-xs">
                  {exp.startDate} - {exp.isPresent ? 'Present' : exp.endDate}
                </span>
              </div>
              <div className="text-slate-700 text-xs italic">{exp.company}{exp.location && `, ${exp.location}`}</div>
              {exp.description && <p className="text-slate-600 text-xs mt-1">{exp.description}</p>}
            </div>
          ))}
        </div>
      )}

      {resume.education.length > 0 && (
        <div className="mb-4">
          <h2 className="text-lg font-bold text-slate-800 border-b border-slate-300 pb-1 mb-2">
            EDUCATION
          </h2>
          {resume.education.map((edu) => (
            <div key={edu.id} className="mb-2">
              <div className="flex justify-between items-baseline">
                <span className="font-bold text-slate-900">{edu.degree}</span>
                <span className="text-slate-600 text-xs">{edu.graduationDate}</span>
              </div>
              <div className="text-slate-700 text-xs italic">
                {edu.institution}{edu.location && `, ${edu.location}`}
              </div>
            </div>
          ))}
        </div>
      )}

      {resume.skills.length > 0 && (
        <div>
          <h2 className="text-lg font-bold text-slate-800 border-b border-slate-300 pb-1 mb-2">
            SKILLS
          </h2>
          <p className="text-slate-700 text-xs">
            {resume.skills.map(s => s.name).join(' • ')}
          </p>
        </div>
      )}
    </div>
  )
}

function ModernTemplate({ resume }: { resume: Resume }) {
  return (
    <div className="h-full flex">
      <div className="w-1/3 bg-slate-800 text-white p-6">
        {resume.personalInfo.photoUrl ? (
          <img src={resume.personalInfo.photoUrl} alt="Profile" className="w-24 h-24 rounded-full mx-auto mb-4" />
        ) : (
          <div className="w-24 h-24 rounded-full bg-slate-700 mx-auto mb-4 flex items-center justify-center">
            <span className="text-2xl font-bold">{resume.personalInfo.fullName?.[0] || '?'}</span>
          </div>
        )}
        
        <h1 className="text-xl font-bold text-center mb-2">{resume.personalInfo.fullName || 'Your Name'}</h1>
        <p className="text-slate-300 text-xs text-center mb-6">Professional Resume</p>

        <div className="space-y-4 text-xs">
          {resume.personalInfo.email && (
            <div>
              <div className="text-slate-400 mb-1">Email</div>
              <div>{resume.personalInfo.email}</div>
            </div>
          )}
          {resume.personalInfo.phone && (
            <div>
              <div className="text-slate-400 mb-1">Phone</div>
              <div>{resume.personalInfo.phone}</div>
            </div>
          )}
          {resume.personalInfo.location && (
            <div>
              <div className="text-slate-400 mb-1">Location</div>
              <div>{resume.personalInfo.location}</div>
            </div>
          )}
          {resume.personalInfo.linkedIn && (
            <div>
              <div className="text-slate-400 mb-1">LinkedIn</div>
              <div className="truncate">{resume.personalInfo.linkedIn}</div>
            </div>
          )}
        </div>

        {resume.skills.length > 0 && (
          <div className="mt-6">
            <h3 className="font-bold text-sm mb-2">Skills</h3>
            <div className="flex flex-wrap gap-1">
              {resume.skills.slice(0, 8).map((skill) => (
                <span key={skill.id} className="px-2 py-1 bg-slate-700 rounded text-xs">
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="w-2/3 p-6 bg-white">
        {resume.summary && (
          <div className="mb-6">
            <h2 className="text-lg font-bold text-slate-800 mb-2">Summary</h2>
            <p className="text-slate-600 text-sm">{resume.summary}</p>
          </div>
        )}

        {resume.experience.length > 0 && (
          <div className="mb-6">
            <h2 className="text-lg font-bold text-slate-800 mb-3">Experience</h2>
            {resume.experience.map((exp) => (
              <div key={exp.id} className="mb-4">
                <div className="font-bold text-slate-900">{exp.jobTitle}</div>
                <div className="text-slate-600 text-sm">
                  {exp.company}{exp.location && `, ${exp.location}`} | {exp.startDate} - {exp.isPresent ? 'Present' : exp.endDate}
                </div>
                {exp.description && <p className="text-slate-600 text-xs mt-1">{exp.description}</p>}
              </div>
            ))}
          </div>
        )}

        {resume.education.length > 0 && (
          <div className="mb-6">
            <h2 className="text-lg font-bold text-slate-800 mb-3">Education</h2>
            {resume.education.map((edu) => (
              <div key={edu.id} className="mb-2">
                <div className="font-bold text-slate-900">{edu.degree}</div>
                <div className="text-slate-600 text-sm">
                  {edu.institution} | {edu.graduationDate}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function MinimalTemplate({ resume }: { resume: Resume }) {
  return (
    <div className="p-8 h-full">
      <h1 className="text-3xl font-light text-slate-900 mb-2">
        {resume.personalInfo.fullName || 'Your Name'}
      </h1>
      
      <div className="flex flex-wrap gap-4 text-sm text-slate-500 mb-6">
        {resume.personalInfo.email && <span>{resume.personalInfo.email}</span>}
        {resume.personalInfo.phone && <span>{resume.personalInfo.phone}</span>}
        {resume.personalInfo.location && <span>{resume.personalInfo.location}</span>}
      </div>

      {resume.summary && (
        <div className="mb-6">
          <p className="text-slate-600 leading-relaxed">{resume.summary}</p>
        </div>
      )}

      {resume.experience.length > 0 && (
        <div className="mb-6">
          <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3">Experience</h2>
          {resume.experience.map((exp) => (
            <div key={exp.id} className="mb-4">
              <div className="font-medium text-slate-900">{exp.jobTitle}</div>
              <div className="text-slate-600 text-sm">
                {exp.company} — {exp.startDate} - {exp.isPresent ? 'Present' : exp.endDate}
              </div>
              {exp.description && <p className="text-slate-500 text-sm mt-1">{exp.description}</p>}
            </div>
          ))}
        </div>
      )}

      {resume.education.length > 0 && (
        <div className="mb-6">
          <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3">Education</h2>
          {resume.education.map((edu) => (
            <div key={edu.id} className="mb-2">
              <div className="font-medium text-slate-900">{edu.degree}</div>
              <div className="text-slate-600 text-sm">{edu.institution}, {edu.graduationDate}</div>
            </div>
          ))}
        </div>
      )}

      {resume.skills.length > 0 && (
        <div>
          <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3">Skills</h2>
          <p className="text-slate-600 text-sm">{resume.skills.map(s => s.name).join(', ')}</p>
        </div>
      )}
    </div>
  )
}

function ExecutiveTemplate({ resume }: { resume: Resume }) {
  return (
    <div className="h-full flex">
      <div className="w-2/5 bg-indigo-900 text-white p-6">
        {resume.personalInfo.photoUrl ? (
          <img src={resume.personalInfo.photoUrl} alt="Profile" className="w-20 h-20 rounded-full mx-auto mb-4" />
        ) : (
          <div className="w-20 h-20 rounded-full bg-indigo-700 mx-auto mb-4 flex items-center justify-center">
            <span className="text-xl font-bold">{resume.personalInfo.fullName?.[0] || '?'}</span>
          </div>
        )}
        
        <h1 className="text-lg font-bold text-center mb-1">{resume.personalInfo.fullName || 'Your Name'}</h1>
        <p className="text-indigo-200 text-xs text-center mb-6">Executive Profile</p>

        <div className="space-y-3 text-xs">
          {resume.personalInfo.email && <div>{resume.personalInfo.email}</div>}
          {resume.personalInfo.phone && <div>{resume.personalInfo.phone}</div>}
          {resume.personalInfo.location && <div>{resume.personalInfo.location}</div>}
        </div>

        {resume.skills.length > 0 && (
          <div className="mt-8">
            <h3 className="font-bold text-sm mb-2 text-indigo-200">Core Competencies</h3>
            <div className="space-y-1 text-xs">
              {resume.skills.slice(0, 6).map((skill) => (
                <div key={skill.id}>• {skill.name}</div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="w-3/5 p-6 bg-white">
        {resume.summary && (
          <div className="mb-5">
            <h2 className="text-md font-bold text-indigo-900 mb-2">Executive Summary</h2>
            <p className="text-slate-600 text-xs">{resume.summary}</p>
          </div>
        )}

        {resume.experience.length > 0 && (
          <div className="mb-5">
            <h2 className="text-md font-bold text-indigo-900 mb-3">Professional Experience</h2>
            {resume.experience.map((exp) => (
              <div key={exp.id} className="mb-3">
                <div className="font-bold text-slate-900 text-sm">{exp.jobTitle}</div>
                <div className="text-slate-600 text-xs">{exp.company} | {exp.startDate} - {exp.isPresent ? 'Present' : exp.endDate}</div>
                {exp.description && <p className="text-slate-500 text-xs mt-1">{exp.description}</p>}
              </div>
            ))}
          </div>
        )}

        {resume.education.length > 0 && (
          <div>
            <h2 className="text-md font-bold text-indigo-900 mb-3">Education</h2>
            {resume.education.map((edu) => (
              <div key={edu.id} className="mb-2">
                <div className="font-bold text-slate-900 text-sm">{edu.degree}</div>
                <div className="text-slate-600 text-xs">{edu.institution} | {edu.graduationDate}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function CreativeTemplate({ resume }: { resume: Resume }) {
  return (
    <div className="h-full">
      <div className="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 p-8 text-white">
        <h1 className="text-3xl font-bold">{resume.personalInfo.fullName || 'Your Name'}</h1>
        <div className="mt-2 flex flex-wrap gap-3 text-sm opacity-90">
          {resume.personalInfo.email && <span>✉ {resume.personalInfo.email}</span>}
          {resume.personalInfo.phone && <span>📞 {resume.personalInfo.phone}</span>}
          {resume.personalInfo.location && <span>📍 {resume.personalInfo.location}</span>}
        </div>
      </div>

      <div className="p-6">
        {resume.summary && (
          <div className="mb-5">
            <h2 className="text-lg font-bold text-pink-600 mb-2">About Me</h2>
            <p className="text-slate-600 text-sm">{resume.summary}</p>
          </div>
        )}

        {resume.experience.length > 0 && (
          <div className="mb-5">
            <h2 className="text-lg font-bold text-pink-600 mb-3">Experience</h2>
            {resume.experience.map((exp) => (
              <div key={exp.id} className="mb-3 pl-4 border-l-2 border-pink-200">
                <div className="font-bold text-slate-900">{exp.jobTitle}</div>
                <div className="text-purple-600 text-sm">{exp.company}</div>
                <div className="text-slate-500 text-xs">{exp.startDate} - {exp.isPresent ? 'Present' : exp.endDate}</div>
                {exp.description && <p className="text-slate-600 text-xs mt-1">{exp.description}</p>}
              </div>
            ))}
          </div>
        )}

        {resume.education.length > 0 && (
          <div className="mb-5">
            <h2 className="text-lg font-bold text-pink-600 mb-3">Education</h2>
            {resume.education.map((edu) => (
              <div key={edu.id} className="mb-2">
                <div className="font-bold text-slate-900">{edu.degree}</div>
                <div className="text-slate-600 text-sm">{edu.institution} | {edu.graduationDate}</div>
              </div>
            ))}
          </div>
        )}

        {resume.skills.length > 0 && (
          <div>
            <h2 className="text-lg font-bold text-pink-600 mb-3">Skills</h2>
            <div className="flex flex-wrap gap-2">
              {resume.skills.map((skill) => (
                <span key={skill.id} className="px-3 py-1 bg-gradient-to-r from-pink-100 to-purple-100 text-purple-700 rounded-full text-xs">
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function TechnicalTemplate({ resume }: { resume: Resume }) {
  return (
    <div className="h-full p-6 bg-slate-900 text-slate-100 font-mono text-xs">
      <div className="border-b border-slate-700 pb-4 mb-4">
        <h1 className="text-2xl font-bold text-green-400">
          {resume.personalInfo.fullName || 'developer'}
        </h1>
        <div className="mt-2 text-slate-400">
          {resume.personalInfo.email && <span>{resume.personalInfo.email}</span>}
          {resume.personalInfo.phone && <span className="ml-3">// {resume.personalInfo.phone}</span>}
        {resume.personalInfo.location && <span className="ml-3">// {resume.personalInfo.location}</span>}
        </div>
      </div>

      {resume.summary && (
        <div className="mb-4">
          <div className="text-green-400 mb-1">// Summary</div>
          <p className="text-slate-300">{resume.summary}</p>
        </div>
      )}

      {resume.skills.length > 0 && (
        <div className="mb-4">
          <div className="text-green-400 mb-2">// Skills</div>
          <div className="grid grid-cols-2 gap-1">
            {resume.skills.map((skill) => (
              <span key={skill.id} className="text-yellow-300">
                • {skill.name}
              </span>
            ))}
          </div>
        </div>
      )}

      {resume.experience.length > 0 && (
        <div className="mb-4">
          <div className="text-green-400 mb-2">// Experience</div>
          {resume.experience.map((exp) => (
            <div key={exp.id} className="mb-3">
              <div>
                <span className="text-yellow-300">{exp.jobTitle}</span>
                <span className="text-slate-500"> @ </span>
                <span className="text-blue-300">{exp.company}</span>
              </div>
              <div className="text-slate-500 ml-4">
                {exp.startDate} - {exp.isPresent ? 'Present' : exp.endDate}
              </div>
              {exp.description && <p className="text-slate-400 mt-1">{exp.description}</p>}
            </div>
          ))}
        </div>
      )}

      {resume.education.length > 0 && (
        <div>
          <div className="text-green-400 mb-2">// Education</div>
          {resume.education.map((edu) => (
            <div key={edu.id} className="mb-2">
              <span className="text-yellow-300">{edu.degree}</span>
              <span className="text-slate-500"> - </span>
              <span className="text-blue-300">{edu.institution}</span>
              <span className="text-slate-500"> ({edu.graduationDate})</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

function ChronologicalTemplate({ resume }: { resume: Resume }) {
  return (
    <div className="p-8 h-full">
      <h1 className="text-3xl font-serif text-slate-900 mb-1">
        {resume.personalInfo.fullName || 'Your Name'}
      </h1>
      <div className="text-slate-600 text-sm mb-6">
        {resume.personalInfo.email} | {resume.personalInfo.phone} | {resume.personalInfo.location}
      </div>

      {resume.summary && (
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-slate-900 border-b border-slate-300 pb-1 mb-2">
            Professional Profile
          </h2>
          <p className="text-slate-700 text-sm">{resume.summary}</p>
        </div>
      )}

      {resume.experience.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-slate-900 border-b border-slate-300 pb-1 mb-4">
            Work History
          </h2>
          {resume.experience.map((exp) => (
            <div key={exp.id} className="mb-4">
              <div className="flex justify-between items-start">
                <div>
                  <div className="font-bold text-slate-900">{exp.jobTitle}</div>
                  <div className="text-slate-600 italic">{exp.company}{exp.location && `, ${exp.location}`}</div>
                </div>
                <div className="text-slate-500 text-sm">{exp.startDate} - {exp.isPresent ? 'Present' : exp.endDate}</div>
              </div>
              {exp.description && <p className="text-slate-700 text-sm mt-2">{exp.description}</p>}
            </div>
          ))}
        </div>
      )}

      {resume.education.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-slate-900 border-b border-slate-300 pb-1 mb-4">
            Education
          </h2>
          {resume.education.map((edu) => (
            <div key={edu.id} className="mb-3">
              <div className="font-bold text-slate-900">{edu.degree}</div>
              <div className="text-slate-600">
                {edu.institution}{edu.location && `, ${edu.location}`} | {edu.graduationDate}
              </div>
            </div>
          ))}
        </div>
      )}

      {resume.skills.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-slate-900 border-b border-slate-300 pb-1 mb-2">
            Key Skills
          </h2>
          <p className="text-slate-700 text-sm">{resume.skills.map(s => s.name).join(', ')}</p>
        </div>
      )}
    </div>
  )
}

function SkillsFirstTemplate({ resume }: { resume: Resume }) {
  return (
    <div className="h-full flex">
      <div className="w-1/3 bg-emerald-600 text-white p-6">
        <h1 className="text-xl font-bold mb-2">{resume.personalInfo.fullName || 'Your Name'}</h1>
        
        <div className="text-sm mb-6 opacity-90">
          {resume.personalInfo.email && <div>{resume.personalInfo.email}</div>}
          {resume.personalInfo.phone && <div>{resume.personalInfo.phone}</div>}
          {resume.personalInfo.location && <div>{resume.personalInfo.location}</div>}
        </div>

        {resume.skills.length > 0 && (
          <div className="mb-6">
            <h3 className="font-bold text-sm mb-2">Technical Skills</h3>
            <div className="space-y-1 text-xs">
              {resume.skills.filter(s => s.category === 'technical').map((skill) => (
                <div key={skill.id}>• {skill.name}</div>
              ))}
            </div>
          </div>
        )}

        {resume.skills.filter(s => s.category === 'soft').length > 0 && (
          <div className="mb-6">
            <h3 className="font-bold text-sm mb-2">Soft Skills</h3>
            <div className="space-y-1 text-xs">
              {resume.skills.filter(s => s.category === 'soft').map((skill) => (
                <div key={skill.id}>• {skill.name}</div>
              ))}
            </div>
          </div>
        )}

        {resume.languages.length > 0 && (
          <div>
            <h3 className="font-bold text-sm mb-2">Languages</h3>
            <div className="space-y-1 text-xs">
              {resume.languages.map((lang) => (
                <div key={lang.id}>• {lang.language} - {lang.proficiency}</div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="w-2/3 p-6 bg-white">
        {resume.summary && (
          <div className="mb-6">
            <h2 className="text-lg font-bold text-emerald-700 mb-2">Professional Summary</h2>
            <p className="text-slate-600 text-sm">{resume.summary}</p>
          </div>
        )}

        {resume.experience.length > 0 && (
          <div className="mb-6">
            <h2 className="text-lg font-bold text-emerald-700 mb-3">Work Experience</h2>
            {resume.experience.map((exp) => (
              <div key={exp.id} className="mb-4">
                <div className="font-bold text-slate-900">{exp.jobTitle}</div>
                <div className="text-slate-600 text-sm">
                  {exp.company} — {exp.startDate} - {exp.isPresent ? 'Present' : exp.endDate}
                </div>
              </div>
            ))}
          </div>
        )}

        {resume.education.length > 0 && (
          <div>
            <h2 className="text-lg font-bold text-emerald-700 mb-3">Education</h2>
            {resume.education.map((edu) => (
              <div key={edu.id} className="mb-2">
                <div className="font-bold text-slate-900">{edu.degree}</div>
                <div className="text-slate-600 text-sm">{edu.institution} | {edu.graduationDate}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}