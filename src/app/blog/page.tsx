import Link from 'next/link'
import { FileText, Calendar, ArrowRight } from 'lucide-react'

export default function BlogPage() {
  const posts = [
    {
      title: '10 Resume Mistakes That Cost You the Interview',
      excerpt: 'Learn the most common resume mistakes hiring managers see and how to avoid them.',
      date: 'May 1, 2026',
      category: 'Resume Tips',
      slug: '10-resume-mistakes',
    },
    {
      title: 'How ATS Systems Work and Why It Matters',
      excerpt: 'Understanding Applicant Tracking Systems is key to getting your resume seen by humans.',
      date: 'April 28, 2026',
      category: 'Industry Insights',
      slug: 'how-ats-systems-work',
    },
    {
      title: 'The Best Resume Template for Your Industry',
      excerpt: 'Different industries prefer different resume styles. Find the perfect match for yours.',
      date: 'April 22, 2026',
      category: 'Templates',
      slug: 'best-template-for-industry',
    },
    {
      title: 'Writing a Resume Summary That Gets Results',
      excerpt: 'Your summary is the first thing recruiters read. Make it count with these proven formulas.',
      date: 'April 15, 2026',
      category: 'Writing Tips',
      slug: 'writing-resume-summary',
    },
    {
      title: 'Career Change? How to Pivot Your Resume',
      excerpt: 'Switching industries? Learn how to highlight transferable skills and reframe your experience.',
      date: 'April 8, 2026',
      category: 'Career Advice',
      slug: 'career-change-resume',
    },
    {
      title: 'Resume Keywords That Get You Hired in 2026',
      excerpt: 'The most in-demand keywords recruiters search for this year across major industries.',
      date: 'April 1, 2026',
      category: 'Resume Tips',
      slug: 'resume-keywords-2026',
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
            ResumeForge Blog
          </h1>
          <p className="text-xl text-slate-600">
            Tips, insights, and strategies to land your dream job
          </p>
        </div>
      </section>

      <section className="pb-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {posts.map((post, i) => (
              <article
                key={i}
                className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-lg transition-all duration-300 group cursor-pointer"
              >
                <div className="h-48 bg-gradient-to-br from-indigo-100 to-slate-100 flex items-center justify-center">
                  <FileText className="w-16 h-16 text-indigo-300 group-hover:text-indigo-500 transition-colors" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs font-medium text-indigo-600 bg-indigo-50 px-2 py-1 rounded-full">
                      {post.category}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-slate-500">
                      <Calendar className="w-3 h-3" />
                      {post.date}
                    </span>
                  </div>
                  <h2 className="text-lg font-semibold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-slate-600 text-sm mb-4">{post.excerpt}</p>
                  <Link href="#" className="inline-flex items-center gap-1 text-indigo-600 text-sm font-medium hover:text-indigo-700">
                    Read more <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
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
