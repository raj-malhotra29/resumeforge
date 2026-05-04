import Link from 'next/link'
import { FileText } from 'lucide-react'

export default function TermsPage() {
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
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Terms of Service</h1>
          <p className="text-slate-500">Last updated: May 4, 2026</p>
        </div>

        <div className="prose prose-slate max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">1. Acceptance of Terms</h2>
            <p className="text-slate-700 mb-4">
              By accessing or using ResumeForge (&quot;the Service&quot;), you agree to be bound by these Terms of Service. 
              If you do not agree to these terms, do not use the Service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">2. Description of Service</h2>
            <p className="text-slate-700 mb-4">
              ResumeForge provides an online platform for creating, editing, and exporting professional resumes. 
              The Service includes:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-slate-700">
              <li>Resume creation with multiple templates</li>
              <li>PDF export functionality</li>
              <li>Cloud storage for your resume data</li>
              <li>Account management and authentication</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">3. User Accounts</h2>
            <p className="text-slate-700 mb-4">
              You are responsible for maintaining the confidentiality of your account credentials. 
              You agree to accept responsibility for all activities that occur under your account. 
              You must notify us immediately of any unauthorized use of your account.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">4. Acceptable Use</h2>
            <p className="text-slate-700 mb-4">
              You agree not to:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-slate-700">
              <li>Use the Service for any illegal purpose</li>
              <li>Attempt to gain unauthorized access to the Service</li>
              <li>Interfere with or disrupt the Service or servers</li>
              <li>Use automated means to access the Service without permission</li>
              <li>Resell or redistribute the Service without authorization</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">5. Intellectual Property</h2>
            <p className="text-slate-700 mb-4">
              The Service and its original content, features, and functionality are owned by ResumeForge 
              and are protected by international copyright, trademark, and other intellectual property laws.
            </p>
            <p className="text-slate-700">
              Your resume content remains your property. We do not claim ownership of your data.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">6. Payments & Refunds</h2>
            <p className="text-slate-700 mb-4">
              Paid subscriptions are billed in advance on a monthly basis. We offer a 7-day money-back 
              guarantee for all paid plans. After the refund period, no refunds will be provided for 
              partial months.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">7. Termination</h2>
            <p className="text-slate-700 mb-4">
              We may terminate or suspend your account immediately, without prior notice, for conduct 
              that we believe violates these Terms, is harmful to other users, or is illegal.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">8. Disclaimer of Warranties</h2>
            <p className="text-slate-700 mb-4">
              The Service is provided &quot;as is&quot; and &quot;as available&quot; without warranties of any kind, 
              either express or implied. We do not warrant that the Service will be uninterrupted, 
              secure, or error-free.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">9. Limitation of Liability</h2>
            <p className="text-slate-700 mb-4">
              In no event shall ResumeForge be liable for any indirect, incidental, special, 
              consequential, or punitive damages arising out of or relating to your use of the Service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">10. Contact</h2>
            <p className="text-slate-700">
              For questions about these Terms, contact us at{' '}
              <a href="mailto:legal@resumeforge.com" className="text-indigo-600 hover:text-indigo-700">
                legal@resumeforge.com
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
