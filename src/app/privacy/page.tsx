import Link from 'next/link'
import { FileText } from 'lucide-react'

export default function PrivacyPage() {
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

      <article className="pt-32 pb-20 px-6 max-w-3xl mx-auto">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Privacy Policy</h1>
          <p className="text-slate-500">Last updated: May 4, 2026</p>
        </div>

        <div className="prose prose-slate max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">1. Information We Collect</h2>
            <p className="text-slate-700 mb-4">
              We collect information you provide directly to us, including:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-slate-700">
              <li>Account information (name, email, password)</li>
              <li>Resume content and personal information you enter</li>
              <li>Usage data and analytics</li>
              <li>Device and browser information</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">2. How We Use Your Information</h2>
            <p className="text-slate-700 mb-4">
              We use the information we collect to:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-slate-700">
              <li>Provide, maintain, and improve our services</li>
              <li>Create and manage your account</li>
              <li>Process your resume data and generate PDFs</li>
              <li>Send you technical notices and support messages</li>
              <li>Respond to your comments and questions</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">3. Data Storage & Security</h2>
            <p className="text-slate-700 mb-4">
              Your data is stored securely using Supabase infrastructure with industry-standard encryption. 
              We implement appropriate technical and organizational measures to protect your personal information 
              against unauthorized access, alteration, disclosure, or destruction.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">4. Third-Party Services</h2>
            <p className="text-slate-700 mb-4">
              We use third-party services that may collect information:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-slate-700">
              <li>Supabase (database and authentication)</li>
              <li>Vercel (hosting and analytics)</li>
              <li>Google OAuth (optional authentication)</li>
            </ul>
            <p className="text-slate-700">
              These services have their own privacy policies. We recommend reviewing them.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">5. Data Sharing</h2>
            <p className="text-slate-700 mb-4">
              We do not sell, trade, or rent your personal information to third parties. We may share your 
              information only in the following circumstances:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-slate-700">
              <li>With your consent</li>
              <li>To comply with legal obligations</li>
              <li>To protect our rights and prevent fraud</li>
              <li>In connection with a business transfer or merger</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">6. Your Rights</h2>
            <p className="text-slate-700 mb-4">
              You have the right to:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-slate-700">
              <li>Access your personal data</li>
              <li>Correct inaccurate data</li>
              <li>Request deletion of your data</li>
              <li>Export your resume data</li>
              <li>Withdraw consent at any time</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">7. Contact Us</h2>
            <p className="text-slate-700">
              If you have questions about this Privacy Policy, please contact us at{' '}
              <a href="mailto:privacy@resumeforge.com" className="text-indigo-600 hover:text-indigo-700">
                privacy@resumeforge.com
              </a>
            </p>
          </section>
        </div>
      </article>

      <footer className="py-12 px-6 bg-slate-900">
        <div className="max-w-7xl mx-auto text-center text-slate-400 text-sm">
          <p>© 2026 ResumeForge. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
