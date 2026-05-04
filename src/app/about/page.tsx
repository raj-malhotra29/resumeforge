import Link from 'next/link'
import { FileText, Target, Users, Award, Globe } from 'lucide-react'

export default function AboutPage() {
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

      <section className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            Empowering Job Seekers Worldwide
          </h1>
          <p className="text-xl text-slate-600 leading-relaxed">
            ResumeForge was built with a simple mission: make professional resume creation 
            accessible to everyone. No design skills required, no expensive software needed — 
            just beautiful resumes that get you hired.
          </p>
        </div>
      </section>

      <section className="py-16 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { icon: Users, stat: '50K+', label: 'Active Users' },
              { icon: Globe, stat: '120+', label: 'Countries' },
              { icon: Award, stat: '200K+', label: 'Resumes Created' },
              { icon: Target, stat: '89%', label: 'Interview Rate' },
            ].map((item, i) => (
              <div key={i} className="p-6">
                <item.icon className="w-10 h-10 text-indigo-600 mx-auto mb-4" />
                <div className="text-3xl font-bold text-slate-900 mb-2">{item.stat}</div>
                <div className="text-slate-600">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">Our Story</h2>
          <div className="space-y-6 text-lg text-slate-700 leading-relaxed">
            <p>
              ResumeForge started in 2024 when our founders noticed a gap in the job market. 
              Millions of qualified candidates were being overlooked because their resumes didn&apos;t 
              effectively showcase their skills and experience.
            </p>
            <p>
              Traditional resume builders were either too complex, too expensive, or produced 
              generic-looking documents that blended in rather than stood out. We knew there had 
              to be a better way.
            </p>
            <p>
              So we built ResumeForge — a platform that combines beautiful design templates with 
              ATS-optimization techniques to help job seekers create resumes that actually get results. 
              Every template is crafted by professional designers and tested against real-world 
              Applicant Tracking Systems.
            </p>
            <p>
              Today, ResumeForge helps thousands of job seekers across 120+ countries create 
              professional resumes. We&apos;re constantly improving our platform based on user feedback 
              and the latest hiring industry insights.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-indigo-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Our Values</h2>
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            {[
              { title: 'Accessibility', desc: 'Professional tools should be available to everyone, regardless of budget or technical skill.' },
              { title: 'Quality', desc: 'We obsess over every detail so your resume looks like it was designed by a professional.' },
              { title: 'Privacy', desc: 'Your personal data belongs to you. We never sell or share your information.' },
            ].map((value, i) => (
              <div key={i} className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-white">
                <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                <p className="text-indigo-100">{value.desc}</p>
              </div>
            ))}
          </div>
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
