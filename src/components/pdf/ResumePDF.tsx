'use client'

import { Document, Page, Text, View, StyleSheet, Font } from '@react-pdf/renderer'
import { Resume } from '@/types/resume'

// Register fonts
Font.register({
  family: 'Inter',
  fonts: [
    { src: 'https://fonts.gstatic.com/s/inter/v13/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hjp-Ek-_EeA.woff2', fontWeight: 400 },
    { src: 'https://fonts.gstatic.com/s/inter/v13/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuI6fAZ9hjp-Ek-_EeA.woff2', fontWeight: 600 },
    { src: 'https://fonts.gstatic.com/s/inter/v13/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuFuYAZ9hjp-Ek-_EeA.woff2', fontWeight: 700 },
  ],
})

const baseStyles = StyleSheet.create({
  page: { padding: 40, fontFamily: 'Inter', fontSize: 10, color: '#1e293b' },
  section: { marginBottom: 12 },
  name: { fontSize: 20, fontWeight: 700, color: '#0f172a' },
  subtitle: { fontSize: 10, color: '#64748b', marginTop: 2 },
  sectionTitle: { fontSize: 12, fontWeight: 600, color: '#334155', marginBottom: 6, borderBottomWidth: 1, borderBottomColor: '#e2e8f0', paddingBottom: 3 },
  text: { color: '#475569', lineHeight: 1.5 },
  small: { fontSize: 9, color: '#64748b' },
  bold: { fontWeight: 600 },
})

interface ResumePDFProps {
  resume: Resume
}

export default function ResumePDF({ resume }: ResumePDFProps) {
  const template = resume.templateId || 'modern'

  const renderContent = () => {
    switch (template) {
      case 'classic': return <ClassicPDF resume={resume} />
      case 'modern': return <ModernPDF resume={resume} />
      case 'minimal': return <MinimalPDF resume={resume} />
      case 'executive': return <ExecutivePDF resume={resume} />
      case 'creative': return <CreativePDF resume={resume} />
      case 'technical': return <TechnicalPDF resume={resume} />
      case 'chronological': return <ChronologicalPDF resume={resume} />
      case 'skills-first': return <SkillsFirstPDF resume={resume} />
      default: return <ModernPDF resume={resume} />
    }
  }

  return (
    <Document>
      <Page size="A4" style={baseStyles.page}>
        {renderContent()}
      </Page>
    </Document>
  )
}

function ClassicPDF({ resume }: { resume: Resume }) {
  const pi = resume.personalInfo
  return (
    <View>
      <View style={{ borderBottomWidth: 2, borderBottomColor: '#1e293b', paddingBottom: 10, marginBottom: 10 }}>
        <Text style={[baseStyles.name, { textTransform: 'uppercase', textAlign: 'center' }]}>{pi.fullName || 'Your Name'}</Text>
        <Text style={{ ...baseStyles.subtitle, textAlign: 'center' }}>
          {pi.email} {pi.phone && `| ${pi.phone}`} {pi.location && `| ${pi.location}`}
        </Text>
      </View>
      {resume.summary && (
        <View style={baseStyles.section}>
          <Text style={baseStyles.sectionTitle}>PROFESSIONAL SUMMARY</Text>
          <Text style={baseStyles.text}>{resume.summary}</Text>
        </View>
      )}
      {resume.experience.length > 0 && (
        <View style={baseStyles.section}>
          <Text style={baseStyles.sectionTitle}>WORK EXPERIENCE</Text>
          {resume.experience.map(exp => (
            <View key={exp.id} style={{ marginBottom: 8 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text style={baseStyles.bold}>{exp.jobTitle}</Text>
                <Text style={baseStyles.small}>{exp.startDate} - {exp.isPresent ? 'Present' : exp.endDate}</Text>
              </View>
              <Text style={baseStyles.small}>{exp.company}{exp.location && `, ${exp.location}`}</Text>
              {exp.description && <Text style={baseStyles.text}>{exp.description}</Text>}
            </View>
          ))}
        </View>
      )}
      {resume.education.length > 0 && (
        <View style={baseStyles.section}>
          <Text style={baseStyles.sectionTitle}>EDUCATION</Text>
          {resume.education.map(edu => (
            <View key={edu.id} style={{ marginBottom: 6 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text style={baseStyles.bold}>{edu.degree}</Text>
                <Text style={baseStyles.small}>{edu.graduationDate}</Text>
              </View>
              <Text style={baseStyles.small}>{edu.institution}{edu.location && `, ${edu.location}`}</Text>
            </View>
          ))}
        </View>
      )}
      {resume.skills.length > 0 && (
        <View>
          <Text style={baseStyles.sectionTitle}>SKILLS</Text>
          <Text style={baseStyles.text}>{resume.skills.map(s => s.name).join(' • ')}</Text>
        </View>
      )}
    </View>
  )
}

function ModernPDF({ resume }: { resume: Resume }) {
  const pi = resume.personalInfo
  return (
    <View style={{ flexDirection: 'row' }}>
      <View style={{ width: '30%', backgroundColor: '#1e293b', padding: 20, color: 'white' }}>
        {pi.fullName && <Text style={{ color: 'white', fontSize: 16, fontWeight: 700, marginBottom: 4 }}>{pi.fullName}</Text>}
        <Text style={{ color: '#94a3b8', fontSize: 9 }}>Resume</Text>
        <View style={{ marginTop: 20 }}>
          {pi.email && <Text style={{ color: '#cbd5e1', fontSize: 9 }}>{pi.email}</Text>}
          {pi.phone && <Text style={{ color: '#cbd5e1', fontSize: 9, marginTop: 4 }}>{pi.phone}</Text>}
          {pi.location && <Text style={{ color: '#cbd5e1', fontSize: 9, marginTop: 4 }}>{pi.location}</Text>}
        </View>
        {resume.skills.length > 0 && (
          <View style={{ marginTop: 20 }}>
            <Text style={{ color: '#94a3b8', fontSize: 10, fontWeight: 600, marginBottom: 8 }}>Skills</Text>
            {resume.skills.map(s => (
              <Text key={s.id} style={{ color: '#cbd5e1', fontSize: 8, marginBottom: 2 }}>• {s.name}</Text>
            ))}
          </View>
        )}
      </View>
      <View style={{ width: '70%', padding: 20 }}>
        {resume.summary && (
          <View style={{ marginBottom: 15 }}>
            <Text style={{ fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Summary</Text>
            <Text style={baseStyles.text}>{resume.summary}</Text>
          </View>
        )}
        {resume.experience.length > 0 && (
          <View style={{ marginBottom: 15 }}>
            <Text style={{ fontSize: 12, fontWeight: 600, marginBottom: 6 }}>Experience</Text>
            {resume.experience.map(exp => (
              <View key={exp.id} style={{ marginBottom: 8 }}>
                <Text style={baseStyles.bold}>{exp.jobTitle}</Text>
                <Text style={baseStyles.small}>{exp.company} | {exp.startDate} - {exp.isPresent ? 'Present' : exp.endDate}</Text>
              </View>
            ))}
          </View>
        )}
        {resume.education.length > 0 && (
          <View>
            <Text style={{ fontSize: 12, fontWeight: 600, marginBottom: 6 }}>Education</Text>
            {resume.education.map(edu => (
              <View key={edu.id} style={{ marginBottom: 6 }}>
                <Text style={baseStyles.bold}>{edu.degree}</Text>
                <Text style={baseStyles.small}>{edu.institution} | {edu.graduationDate}</Text>
              </View>
            ))}
          </View>
        )}
      </View>
    </View>
  )
}

function MinimalPDF({ resume }: { resume: Resume }) {
  const pi = resume.personalInfo
  return (
    <View>
      <Text style={{ fontSize: 24, fontWeight: 300, marginBottom: 4 }}>{pi.fullName || 'Your Name'}</Text>
      <Text style={{ fontSize: 10, color: '#64748b', marginBottom: 16 }}>
        {[pi.email, pi.phone, pi.location].filter(Boolean).join(' | ')}
      </Text>
      {resume.summary && (
        <View style={{ marginBottom: 16 }}>
          <Text style={{ ...baseStyles.text, fontSize: 11 }}>{resume.summary}</Text>
        </View>
      )}
      {resume.experience.length > 0 && (
        <View style={{ marginBottom: 16 }}>
          <Text style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>Experience</Text>
          {resume.experience.map(exp => (
            <View key={exp.id} style={{ marginBottom: 8 }}>
              <Text style={{ fontWeight: 500 }}>{exp.jobTitle}</Text>
              <Text style={{ fontSize: 10, color: '#64748b' }}>{exp.company} — {exp.startDate} - {exp.isPresent ? 'Present' : exp.endDate}</Text>
            </View>
          ))}
        </View>
      )}
      {resume.education.length > 0 && (
        <View style={{ marginBottom: 16 }}>
          <Text style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>Education</Text>
          {resume.education.map(edu => (
            <View key={edu.id} style={{ marginBottom: 4 }}>
              <Text style={{ fontWeight: 500 }}>{edu.degree}</Text>
              <Text style={{ fontSize: 10, color: '#64748b' }}>{edu.institution}, {edu.graduationDate}</Text>
            </View>
          ))}
        </View>
      )}
      {resume.skills.length > 0 && (
        <View>
          <Text style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>Skills</Text>
          <Text style={{ fontSize: 10, color: '#64748b' }}>{resume.skills.map(s => s.name).join(', ')}</Text>
        </View>
      )}
    </View>
  )
}

function ExecutivePDF({ resume }: { resume: Resume }) {
  const pi = resume.personalInfo
  return (
    <View style={{ flexDirection: 'row' }}>
      <View style={{ width: '35%', backgroundColor: '#4338ca', padding: 20, color: 'white' }}>
        <Text style={{ color: 'white', fontSize: 14, fontWeight: 700, marginBottom: 2 }}>{pi.fullName || 'Your Name'}</Text>
        <Text style={{ color: '#c7d2fe', fontSize: 9 }}>Executive Profile</Text>
        <View style={{ marginTop: 20 }}>
          {pi.email && <Text style={{ color: '#e0e7ff', fontSize: 9 }}>{pi.email}</Text>}
          {pi.phone && <Text style={{ color: '#e0e7ff', fontSize: 9, marginTop: 4 }}>{pi.phone}</Text>}
          {pi.location && <Text style={{ color: '#e0e7ff', fontSize: 9, marginTop: 4 }}>{pi.location}</Text>}
        </View>
        {resume.skills.length > 0 && (
          <View style={{ marginTop: 20 }}>
            <Text style={{ color: '#c7d2fe', fontSize: 10, fontWeight: 600, marginBottom: 6 }}>Core Competencies</Text>
            {resume.skills.slice(0, 6).map(s => (
              <Text key={s.id} style={{ color: '#e0e7ff', fontSize: 9, marginBottom: 2 }}>• {s.name}</Text>
            ))}
          </View>
        )}
      </View>
      <View style={{ width: '65%', padding: 20 }}>
        {resume.summary && (
          <View style={{ marginBottom: 12 }}>
            <Text style={{ fontSize: 11, fontWeight: 600, color: '#4338ca', marginBottom: 4 }}>Executive Summary</Text>
            <Text style={baseStyles.text}>{resume.summary}</Text>
          </View>
        )}
        {resume.experience.length > 0 && (
          <View style={{ marginBottom: 12 }}>
            <Text style={{ fontSize: 11, fontWeight: 600, color: '#4338ca', marginBottom: 6 }}>Professional Experience</Text>
            {resume.experience.map(exp => (
              <View key={exp.id} style={{ marginBottom: 8 }}>
                <Text style={baseStyles.bold}>{exp.jobTitle}</Text>
                <Text style={baseStyles.small}>{exp.company} | {exp.startDate} - {exp.isPresent ? 'Present' : exp.endDate}</Text>
              </View>
            ))}
          </View>
        )}
        {resume.education.length > 0 && (
          <View>
            <Text style={{ fontSize: 11, fontWeight: 600, color: '#4338ca', marginBottom: 6 }}>Education</Text>
            {resume.education.map(edu => (
              <View key={edu.id} style={{ marginBottom: 4 }}>
                <Text style={baseStyles.bold}>{edu.degree}</Text>
                <Text style={baseStyles.small}>{edu.institution} | {edu.graduationDate}</Text>
              </View>
            ))}
          </View>
        )}
      </View>
    </View>
  )
}

function CreativePDF({ resume }: { resume: Resume }) {
  const pi = resume.personalInfo
  return (
    <View>
      <View style={{ backgroundColor: '#ec4899', padding: 20, flexDirection: 'row', justifyContent: 'space-between' }}>
        <View>
          <Text style={{ color: 'white', fontSize: 22, fontWeight: 700 }}>{pi.fullName || 'Your Name'}</Text>
          <Text style={{ color: '#fce7f3', fontSize: 10, marginTop: 4 }}>
            {[pi.email, pi.phone, pi.location].filter(Boolean).join(' | ')}
          </Text>
        </View>
      </View>
      <View style={{ padding: 20 }}>
        {resume.summary && (
          <View style={{ marginBottom: 12 }}>
            <Text style={{ fontSize: 12, fontWeight: 600, color: '#db2777', marginBottom: 4 }}>About Me</Text>
            <Text style={baseStyles.text}>{resume.summary}</Text>
          </View>
        )}
        {resume.experience.length > 0 && (
          <View style={{ marginBottom: 12 }}>
            <Text style={{ fontSize: 12, fontWeight: 600, color: '#db2777', marginBottom: 6 }}>Experience</Text>
            {resume.experience.map(exp => (
              <View key={exp.id} style={{ marginBottom: 8, paddingLeft: 10, borderLeftWidth: 2, borderLeftColor: '#f9a8d4' }}>
                <Text style={baseStyles.bold}>{exp.jobTitle}</Text>
                <Text style={{ color: '#9333ea', fontSize: 10 }}>{exp.company}</Text>
                <Text style={baseStyles.small}>{exp.startDate} - {exp.isPresent ? 'Present' : exp.endDate}</Text>
              </View>
            ))}
          </View>
        )}
        {resume.education.length > 0 && (
          <View style={{ marginBottom: 12 }}>
            <Text style={{ fontSize: 12, fontWeight: 600, color: '#db2777', marginBottom: 6 }}>Education</Text>
            {resume.education.map(edu => (
              <View key={edu.id} style={{ marginBottom: 4 }}>
                <Text style={baseStyles.bold}>{edu.degree}</Text>
                <Text style={baseStyles.small}>{edu.institution} | {edu.graduationDate}</Text>
              </View>
            ))}
          </View>
        )}
        {resume.skills.length > 0 && (
          <View>
            <Text style={{ fontSize: 12, fontWeight: 600, color: '#db2777', marginBottom: 6 }}>Skills</Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
              {resume.skills.map(s => (
                <Text key={s.id} style={{ backgroundColor: '#fce7f3', color: '#7c3aed', padding: '4 8', borderRadius: 10, fontSize: 9, margin: 2 }}>
                  {s.name}
                </Text>
              ))}
            </View>
          </View>
        )}
      </View>
    </View>
  )
}

function TechnicalPDF({ resume }: { resume: Resume }) {
  const pi = resume.personalInfo
  return (
    <View style={{ backgroundColor: '#0f172a', padding: 30, color: '#e2e8f0' }}>
      <Text style={{ fontSize: 18, fontWeight: 700, color: '#4ade80', marginBottom: 4 }}>{pi.fullName || 'developer'}</Text>
      <Text style={{ fontSize: 10, color: '#94a3b8' }}>
        {pi.email} // {pi.phone} // {pi.location}
      </Text>
      {resume.summary && (
        <View style={{ marginTop: 12 }}>
          <Text style={{ color: '#4ade80', fontSize: 10 }}>// Summary</Text>
          <Text style={{ color: '#cbd5e1', marginTop: 2 }}>{resume.summary}</Text>
        </View>
      )}
      {resume.skills.length > 0 && (
        <View style={{ marginTop: 12 }}>
          <Text style={{ color: '#4ade80', fontSize: 10 }}>// Skills</Text>
          <Text style={{ color: '#facc15', marginTop: 4 }}>{resume.skills.map(s => s.name).join(' | ')}</Text>
        </View>
      )}
      {resume.experience.length > 0 && (
        <View style={{ marginTop: 12 }}>
          <Text style={{ color: '#4ade80', fontSize: 10 }}>// Experience</Text>
          {resume.experience.map(exp => (
            <View key={exp.id} style={{ marginTop: 8 }}>
              <Text><Text style={{ color: '#facc15' }}>{exp.jobTitle}</Text><Text style={{ color: '#64748b' }}> @ </Text><Text style={{ color: '#60a5fa' }}>{exp.company}</Text></Text>
              <Text style={{ color: '#64748b', fontSize: 9 }}>{exp.startDate} - {exp.isPresent ? 'Present' : exp.endDate}</Text>
            </View>
          ))}
        </View>
      )}
      {resume.education.length > 0 && (
        <View style={{ marginTop: 12 }}>
          <Text style={{ color: '#4ade80', fontSize: 10 }}>// Education</Text>
          {resume.education.map(edu => (
            <Text key={edu.id} style={{ marginTop: 4 }}>
              <Text style={{ color: '#facc15' }}>{edu.degree}</Text><Text style={{ color: '#64748b' }}> - </Text><Text style={{ color: '#60a5fa' }}>{edu.institution}</Text><Text style={{ color: '#64748b' }}> ({edu.graduationDate})</Text>
            </Text>
          ))}
        </View>
      )}
    </View>
  )
}

function ChronologicalPDF({ resume }: { resume: Resume }) {
  const pi = resume.personalInfo
  return (
    <View>
      <Text style={{ fontSize: 24, fontFamily: 'Times-Roman', marginBottom: 2 }}>{pi.fullName || 'Your Name'}</Text>
      <Text style={{ fontSize: 10, color: '#64748b', marginBottom: 16 }}>{[pi.email, pi.phone, pi.location].filter(Boolean).join(' | ')}</Text>
      {resume.summary && (
        <View style={{ marginBottom: 16 }}>
          <Text style={{ fontSize: 12, fontWeight: 600, borderBottomWidth: 1, borderBottomColor: '#cbd5e1', paddingBottom: 2, marginBottom: 6 }}>Professional Profile</Text>
          <Text style={baseStyles.text}>{resume.summary}</Text>
        </View>
      )}
      {resume.experience.length > 0 && (
        <View style={{ marginBottom: 16 }}>
          <Text style={{ fontSize: 12, fontWeight: 600, borderBottomWidth: 1, borderBottomColor: '#cbd5e1', paddingBottom: 2, marginBottom: 8 }}>Work History</Text>
          {resume.experience.map(exp => (
            <View key={exp.id} style={{ marginBottom: 10 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text style={{ fontWeight: 600 }}>{exp.jobTitle}</Text>
                <Text style={{ fontSize: 10, color: '#64748b' }}>{exp.startDate} - {exp.isPresent ? 'Present' : exp.endDate}</Text>
              </View>
              <Text style={{ fontStyle: 'italic', color: '#475569' }}>{exp.company}{exp.location && `, ${exp.location}`}</Text>
              {exp.description && <Text style={baseStyles.text}>{exp.description}</Text>}
            </View>
          ))}
        </View>
      )}
      {resume.education.length > 0 && (
        <View style={{ marginBottom: 16 }}>
          <Text style={{ fontSize: 12, fontWeight: 600, borderBottomWidth: 1, borderBottomColor: '#cbd5e1', paddingBottom: 2, marginBottom: 8 }}>Education</Text>
          {resume.education.map(edu => (
            <View key={edu.id} style={{ marginBottom: 6 }}>
              <Text style={{ fontWeight: 600 }}>{edu.degree}</Text>
              <Text style={{ color: '#475569' }}>{edu.institution}{edu.location && `, ${edu.location}`} | {edu.graduationDate}</Text>
            </View>
          ))}
        </View>
      )}
      {resume.skills.length > 0 && (
        <View>
          <Text style={{ fontSize: 12, fontWeight: 600, borderBottomWidth: 1, borderBottomColor: '#cbd5e1', paddingBottom: 2, marginBottom: 4 }}>Key Skills</Text>
          <Text style={baseStyles.text}>{resume.skills.map(s => s.name).join(', ')}</Text>
        </View>
      )}
    </View>
  )
}

function SkillsFirstPDF({ resume }: { resume: Resume }) {
  const pi = resume.personalInfo
  return (
    <View style={{ flexDirection: 'row' }}>
      <View style={{ width: '30%', backgroundColor: '#059669', padding: 20, color: 'white' }}>
        <Text style={{ color: 'white', fontSize: 14, fontWeight: 700, marginBottom: 4 }}>{pi.fullName || 'Your Name'}</Text>
        <Text style={{ color: '#a7f3d0', fontSize: 9 }}>
          {[pi.email, pi.phone, pi.location].filter(Boolean).join('\n')}
        </Text>
        {resume.skills.length > 0 && (
          <View style={{ marginTop: 20 }}>
            <Text style={{ color: '#a7f3d0', fontSize: 10, fontWeight: 600, marginBottom: 6 }}>Technical Skills</Text>
            {resume.skills.filter(s => s.category === 'technical').map(s => (
              <Text key={s.id} style={{ color: '#d1fae5', fontSize: 9, marginBottom: 2 }}>• {s.name}</Text>
            ))}
          </View>
        )}
        {resume.skills.filter(s => s.category === 'soft').length > 0 && (
          <View style={{ marginTop: 12 }}>
            <Text style={{ color: '#a7f3d0', fontSize: 10, fontWeight: 600, marginBottom: 6 }}>Soft Skills</Text>
            {resume.skills.filter(s => s.category === 'soft').map(s => (
              <Text key={s.id} style={{ color: '#d1fae5', fontSize: 9, marginBottom: 2 }}>• {s.name}</Text>
            ))}
          </View>
        )}
        {resume.languages.length > 0 && (
          <View style={{ marginTop: 12 }}>
            <Text style={{ color: '#a7f3d0', fontSize: 10, fontWeight: 600, marginBottom: 6 }}>Languages</Text>
            {resume.languages.map(l => (
              <Text key={l.id} style={{ color: '#d1fae5', fontSize: 9, marginBottom: 2 }}>• {l.language} - {l.proficiency}</Text>
            ))}
          </View>
        )}
      </View>
      <View style={{ width: '70%', padding: 20 }}>
        {resume.summary && (
          <View style={{ marginBottom: 16 }}>
            <Text style={{ fontSize: 12, fontWeight: 600, color: '#047857', marginBottom: 4 }}>Professional Summary</Text>
            <Text style={baseStyles.text}>{resume.summary}</Text>
          </View>
        )}
        {resume.experience.length > 0 && (
          <View style={{ marginBottom: 16 }}>
            <Text style={{ fontSize: 12, fontWeight: 600, color: '#047857', marginBottom: 6 }}>Work Experience</Text>
            {resume.experience.map(exp => (
              <View key={exp.id} style={{ marginBottom: 8 }}>
                <Text style={baseStyles.bold}>{exp.jobTitle}</Text>
                <Text style={{ fontSize: 10, color: '#64748b' }}>{exp.company} — {exp.startDate} - {exp.isPresent ? 'Present' : exp.endDate}</Text>
              </View>
            ))}
          </View>
        )}
        {resume.education.length > 0 && (
          <View>
            <Text style={{ fontSize: 12, fontWeight: 600, color: '#047857', marginBottom: 6 }}>Education</Text>
            {resume.education.map(edu => (
              <View key={edu.id} style={{ marginBottom: 4 }}>
                <Text style={baseStyles.bold}>{edu.degree}</Text>
                <Text style={{ fontSize: 10, color: '#64748b' }}>{edu.institution} | {edu.graduationDate}</Text>
              </View>
            ))}
          </View>
        )}
      </View>
    </View>
  )
}