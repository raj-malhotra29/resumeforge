'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import Button from '@/components/ui/Button'
import { FileText, Plus, LogOut, Trash2, Edit, Copy, MoreVertical } from 'lucide-react'

interface Resume {
  id: string
  title: string
  template_id: string
  updated_at: string
}

export const dynamic = 'force-dynamic'

export default function DashboardPage() {
  const router = useRouter()
  const supabase = createClient()
  const [resumes, setResumes] = useState<Resume[]>([])
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        router.push('/login')
        return
      }
      setUser(user)
      fetchResumes(user.id)
    }
    getUser()
  }, [])

  const fetchResumes = async (userId: string) => {
    const { data, error } = await supabase
      .from('resumes')
      .select('id, title, template_id, updated_at')
      .eq('user_id', userId)
      .eq('is_deleted', false)
      .order('updated_at', { ascending: false })

    if (!error && data) {
      setResumes(data)
    }
    setLoading(false)
  }

  const createNewResume = async () => {
    if (!user) return

    const { data, error } = await supabase
      .from('resumes')
      .insert({
        user_id: user.id,
        title: 'My Resume',
        template_id: 'modern',
        personal_info: {},
        summary: '',
        experience: [],
        education: [],
        skills: [],
        certifications: [],
        languages: [],
        projects: [],
      })
      .select()
      .single()

    if (!error && data) {
      router.push(`/editor/${data.id}`)
    }
  }

  const deleteResume = async (id: string) => {
    if (!confirm('Are you sure you want to delete this resume?')) return

    const { error } = await supabase
      .from('resumes')
      .update({ is_deleted: true })
      .eq('id', id)

    if (!error) {
      setResumes(resumes.filter(r => r.id !== id))
    }
  }

  const duplicateResume = async (resume: Resume) => {
    if (!user) return

    const { data, error } = await supabase
      .from('resumes')
      .insert({
        user_id: user.id,
        title: `${resume.title} (Copy)`,
        template_id: resume.template_id,
        personal_info: {},
        summary: '',
        experience: [],
        education: [],
        skills: [],
        certifications: [],
        languages: [],
        projects: [],
      })
      .select()
      .single()

    if (!error && data) {
      router.push(`/editor/${data.id}`)
    }
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/')
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  }

  const getTemplateName = (templateId: string) => {
    const names: Record<string, string> = {
      classic: 'Classic',
      modern: 'Modern',
      minimal: 'Minimal',
      executive: 'Executive',
      creative: 'Creative',
      technical: 'Technical',
      chronological: 'Chronological',
      'skills-first': 'Skills First',
    }
    return names[templateId] || 'Modern'
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-slate-900">ResumeForge</span>
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-sm text-slate-600">{user?.email}</span>
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">My Resumes</h1>
            <p className="text-slate-600 mt-1">Manage and create your professional resumes</p>
          </div>
          <Button onClick={createNewResume}>
            <Plus className="w-5 h-5 mr-2" />
            Create New Resume
          </Button>
        </div>

        {loading ? (
          <div className="text-center py-20">
            <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
            <p className="text-slate-500 mt-4">Loading...</p>
          </div>
        ) : resumes.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-slate-200">
            <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <FileText className="w-10 h-10 text-slate-400" />
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-2">No resumes yet</h3>
            <p className="text-slate-600 mb-6">Create your first resume to get started</p>
            <Button onClick={createNewResume}>
              <Plus className="w-5 h-5 mr-2" />
              Create Your First Resume
            </Button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resumes.map((resume) => (
              <div
                key={resume.id}
                className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-lg hover:border-indigo-300 transition-all group"
              >
                {/* Preview Area */}
                <div className="aspect-[3/4] bg-gradient-to-br from-slate-50 to-slate-100 p-4">
                  <div className="h-full bg-white rounded shadow-sm border border-slate-100 p-3">
                    <div className="space-y-2">
                      <div className="h-3 bg-slate-200 rounded w-1/2"></div>
                      <div className="h-2 bg-slate-100 rounded"></div>
                      <div className="h-2 bg-slate-100 rounded w-3/4"></div>
                      <div className="mt-4 h-10 bg-indigo-50 rounded"></div>
                    </div>
                  </div>
                </div>

                {/* Info */}
                <div className="p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-slate-900">{resume.title}</h3>
                      <p className="text-sm text-slate-500">{getTemplateName(resume.template_id)}</p>
                      <p className="text-xs text-slate-400 mt-1">Updated {formatDate(resume.updated_at)}</p>
                    </div>
                    <div className="flex gap-1">
                      <Link href={`/editor/${resume.id}`}>
                        <Button variant="ghost" size="sm">
                          <Edit className="w-4 h-4" />
                        </Button>
                      </Link>
                      <Button variant="ghost" size="sm" onClick={() => duplicateResume(resume)}>
                        <Copy className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => deleteResume(resume.id)}>
                        <Trash2 className="w-4 h-4 text-red-500" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Create New Card */}
            <button
              onClick={createNewResume}
              className="bg-white rounded-xl border-2 border-dashed border-slate-300 p-8 flex flex-col items-center justify-center text-center hover:border-indigo-400 hover:bg-indigo-50 transition-all group"
            >
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-indigo-100 transition-colors">
                <Plus className="w-8 h-8 text-slate-400 group-hover:text-indigo-600" />
              </div>
              <span className="font-medium text-slate-600 group-hover:text-indigo-600">Create New Resume</span>
            </button>
          </div>
        )}
      </main>
    </div>
  )
}