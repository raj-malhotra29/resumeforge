import Link from 'next/link'
import { FileText, MapPin, Clock, Globe } from 'lucide-react'

export default function CareersPage() {
  const jobs = [
    {
      title: 'Senior Frontend Engineer',
      department: 'Engineering',
      location: 'Remote',
      type: 'Full-time',
      description: 'Build and scale our resume editor with React, Next.js, and cutting-edge web technologies.',
      tech: ['React', 'Next.js', 'TypeScript'],
    },
    {
      title: 'Product Designer',
      department: 'Design',
      location: 'Remote',
      type: 'Full-time',
      description: 'Design beautiful, intuitive interfaces that help millions create professional resumes.',
      tech: ['Figma', 'Design Systems', 'User Research'],
    },
    {
      title: 'Backend Engineer',
      department: 'Engineering',
      location: 'Remote',
      type: 'Full-time',
      description: 'Scale our infrastructure, optimize database queries, and build robust APIs.',
      tech: ['Node.js', 'PostgreSQL', 'Supabase'],
    },
    {
      title: 'Growth Marketing Manager',
      department: 'Marketing',
      location: 'Remote',
      type: 'Full-time',
      description: 'Drive user acquisition and retention through data-driven marketing strategies.',
      tech: ['Analytics', 'SEO', 'Content Strategy'],
    },
    {
      title: 'Customer Success Specialist',
      department: 'Support',
      location: 'Remote',
      type: 'Full-time',
      description: 'Help our users succeed by providing exceptional support and gathering feedback.',
      tech: ['Communication', 'Problem Solving', 'Empathy'],
    },
  ]

  return (
    <div className="min-h-screen">
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-slate-900">ResumeForge</span>
          </Link>
          <nav className="hidden md:flex items-center gap-8">
            <a href="/#features" className="text-slate-600 hover:text-slate-900 transition-colors">Features</a>
            <a href="/#templates" className="text-slate-600 hover:text-slate-900 transition-colors">Templates</a>
            <a href="/pricing" className="text-slate-600 hover:text-slate-900 transition-colors">Pricing</a>
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/login">
              <span className="text-slate-600 hover:text-slate-900 transition-colors text-sm font-medium">Log in</span>
            </Link>
            <Link href="/register">
              <span className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors">Get Started</span>
            </Link>
          </div>
        </div>
      </header>

      <section className="pt-32 pb-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Join Our Team
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Help us empower millions of job seekers worldwide. We&apos;re building something 
            special and looking for passionate people to join us.
          </p>
        </div>
      </section>

      <section className="py-12 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            {[
              { icon: Globe, title: 'Remote-First', desc: 'Work from anywhere in the world' },
              { icon: Clock, title: 'Flexible Hours', desc: 'Choose when and how you work best' },
              { icon: MapPin, title: 'Annual Retreats', desc: 'Team gatherings in amazing locations' },
            ].map((benefit, i) => (
              <div key={i} className="p-6">
                <benefit.icon className="w-10 h-10 text-indigo-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-slate-900 mb-2">{benefit.title}</h3>
                <p className="text-slate-600">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 mb-8">Open Positions</h2>
          <div className="space-y-4">
            {jobs.map((job, i) => (
              <div
                key={i}
                className="bg-white rounded-xl border border-slate-200 p-6 hover:border-indigo-300 hover:shadow-lg transition-all duration-300 cursor-pointer group"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors">
                      {job.title}
                    </h3>
                    <p className="text-slate-600 text-sm mt-1">{job.description}</p>
                    <div className="flex flex-wrap gap-2 mt-3">
                      {job.tech.map((tech, j) => (
                        <span
                          key={j}
                          className="text-xs bg-slate-100 text-slate-700 px-2 py-1 rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-slate-500 flex-shrink-0">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {job.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {job.type}
                    </span>
                    <span className="bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full text-xs font-medium">
                      {job.department}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-indigo-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Don&apos;t See the Right Role?</h2>
          <p className="text-lg text-indigo-100 mb-8 max-w-2xl mx-auto">
            We&apos;re always looking for talented people. Send us your resume and we&apos;ll keep you in mind for future openings.
          </p>
          <a
            href="mailto:careers@resumeforge.com"
            className="inline-block bg-white text-indigo-600 px-8 py-3 rounded-lg font-medium hover:bg-indigo-50 transition-colors"
          >
            Send Your Resume
          </a>
        </div>
      </section>

      <footer className="py-12 px-6 bg-slate-900">
        <div className="max-w-7xl mx-auto text-center text-slate-400 text-sm">
          <p>© 2026 ResumeForge. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
