import Link from 'next/link'
import { FileText, Layout, Download, Sparkles, Users, Shield, Zap, Palette } from 'lucide-react'
import Button from '@/components/ui/Button'

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-slate-900">ResumeForge</span>
          </Link>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-slate-600 hover:text-slate-900 transition-colors">Features</a>
            <a href="#templates" className="text-slate-600 hover:text-slate-900 transition-colors">Templates</a>
            <Link href="/pricing" className="text-slate-600 hover:text-slate-900 transition-colors">Pricing</Link>
            <Link href="/blog" className="text-slate-600 hover:text-slate-900 transition-colors">Blog</Link>
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button variant="ghost" size="sm">Log in</Button>
            </Link>
            <Link href="/register">
              <Button size="sm">Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 rounded-full text-indigo-700 text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              <span>AI-Powered Resume Builder</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6 leading-tight">
              Build Resumes That
              <span className="text-indigo-600"> Land Interviews</span>
            </h1>
            <p className="text-xl text-slate-600 mb-8 leading-relaxed">
              Create professional, ATS-friendly resumes in minutes. Choose from 8 stunning templates, 
              get real-time preview, and export to PDF instantly.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/register">
                <Button size="lg" className="w-full sm:w-auto">
                  Start Building Free
                </Button>
              </Link>
              <Link href="/register">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  View Templates
                </Button>
              </Link>
            </div>
          </div>

          {/* Hero Image */}
          <div className="mt-16 relative">
            <div className="bg-gradient-to-b from-indigo-100 to-transparent rounded-3xl p-2">
              <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
                <div className="bg-slate-100 px-4 py-3 flex items-center gap-2 border-b border-slate-200">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                </div>
                <div className="p-8 grid md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <div className="h-4 bg-slate-200 rounded w-3/4"></div>
                    <div className="h-4 bg-slate-200 rounded w-1/2"></div>
                    <div className="h-4 bg-slate-200 rounded w-2/3"></div>
                    <div className="h-20 bg-indigo-100 rounded-lg mt-6"></div>
                  </div>
                  <div className="bg-slate-50 rounded-lg p-6 space-y-3">
                    <div className="h-3 bg-slate-200 rounded"></div>
                    <div className="h-3 bg-slate-200 rounded"></div>
                    <div className="h-3 bg-slate-200 rounded w-4/5"></div>
                    <div className="h-3 bg-slate-200 rounded w-3/5"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Everything You Need to Create the Perfect Resume
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Powerful features designed to help you stand out from the competition
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Layout, title: '8 Professional Templates', desc: 'Choose from carefully designed templates for every industry and career level' },
              { icon: Zap, title: 'Real-Time Preview', desc: 'See changes instantly as you type with our live preview feature' },
              { icon: Download, title: 'PDF Export', desc: 'Download ATS-friendly PDFs that pass through resume screening systems' },
              { icon: Sparkles, title: 'AI Suggestions', desc: 'Get smart recommendations to improve your resume content' },
              { icon: Users, title: 'Auto-Save', desc: 'Never lose your work with automatic cloud saving' },
              { icon: Shield, title: 'Privacy First', desc: 'Your data is encrypted and secure. We never share your information' },
            ].map((feature, i) => (
              <div 
                key={i} 
                className="p-6 rounded-xl border border-slate-200 hover:border-indigo-200 hover:shadow-lg transition-all duration-300 group"
              >
                <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-indigo-600 transition-colors">
                  <feature.icon className="w-6 h-6 text-indigo-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">{feature.title}</h3>
                <p className="text-slate-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Templates Section */}
      <section id="templates" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              8 Beautifully Crafted Templates
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Each template is professionally designed and ATS-optimized
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: 'Classic', desc: 'Traditional corporate style' },
              { name: 'Modern', desc: 'Clean with sidebar' },
              { name: 'Minimal', desc: 'Simple white space' },
              { name: 'Executive', desc: 'Two-column compact' },
              { name: 'Creative', desc: 'Bold accent colors' },
              { name: 'Technical', desc: 'Skills-focused layout' },
              { name: 'Chronological', desc: 'Work history focus' },
              { name: 'Skills First', desc: 'Highlight your expertise' },
            ].map((template, i) => (
              <div 
                key={i}
                className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-xl hover:border-indigo-300 transition-all duration-300 group cursor-pointer"
              >
                <div className="aspect-[3/4] bg-gradient-to-br from-slate-50 to-slate-100 p-4">
                  <div className="h-full bg-white rounded shadow-sm border border-slate-100 p-3">
                    <div className="space-y-2">
                      <div className="h-2 bg-slate-200 rounded w-1/3"></div>
                      <div className="h-1.5 bg-slate-100 rounded"></div>
                      <div className="h-1.5 bg-slate-100 rounded w-2/3"></div>
                      <div className="mt-3 grid grid-cols-2 gap-2">
                        <div className="h-8 bg-slate-100 rounded"></div>
                        <div className="h-8 bg-slate-100 rounded"></div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-slate-900">{template.name}</h3>
                  <p className="text-sm text-slate-500">{template.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-indigo-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Build Your Dream Resume?
          </h2>
          <p className="text-lg text-indigo-100 mb-8">
            Join thousands of job seekers who have landed their dream jobs with ResumeForge
          </p>
          <Link href="/register">
            <Button size="lg" className="bg-white text-indigo-600 hover:bg-indigo-50">
              Get Started for Free
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 bg-slate-900">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                  <FileText className="w-5 h-5 text-white" />
                </div>
                <span className="text-lg font-bold text-white">ResumeForge</span>
              </div>
              <p className="text-slate-400 text-sm">
                Build professional resumes that land interviews.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Product</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Templates</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Company</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><Link href="/blog" className="hover:text-white transition-colors">Blog</Link></li>
                <li><Link href="/careers" className="hover:text-white transition-colors">Careers</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Legal</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy</Link></li>
                <li><Link href="/terms" className="hover:text-white transition-colors">Terms</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-center text-slate-400 text-sm">
            © 2026 ResumeForge. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}