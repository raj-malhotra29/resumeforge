import Link from 'next/link'
import { FileText, Check, X } from 'lucide-react'
import Button from '@/components/ui/Button'

export default function PricingPage() {
  const plans = [
    {
      name: 'Free',
      price: '₹0',
      period: 'forever',
      description: 'Perfect for getting started',
      features: [
        { text: '1 resume', included: true },
        { text: '3 templates', included: true },
        { text: 'PDF export', included: true },
        { text: 'Basic sections', included: true },
        { text: 'AI suggestions', included: false },
        { text: 'Custom domains', included: false },
        { text: 'Priority support', included: false },
      ],
      cta: 'Get Started',
      variant: 'outline' as const,
    },
    {
      name: 'Pro',
      price: '₹299',
      period: '/month',
      description: 'For serious job seekers',
      popular: true,
      features: [
        { text: 'Unlimited resumes', included: true },
        { text: 'All 8 templates', included: true },
        { text: 'PDF export', included: true },
        { text: 'All sections', included: true },
        { text: 'AI suggestions', included: true },
        { text: 'Custom domains', included: false },
        { text: 'Priority support', included: true },
      ],
      cta: 'Start Pro Trial',
      variant: 'primary' as const,
    },
    {
      name: 'Team',
      price: '₹799',
      period: '/month',
      description: 'For recruiters & agencies',
      features: [
        { text: 'Unlimited resumes', included: true },
        { text: 'All 8 templates', included: true },
        { text: 'PDF export', included: true },
        { text: 'All sections', included: true },
        { text: 'AI suggestions', included: true },
        { text: 'Custom domains', included: true },
        { text: 'Priority support', included: true },
      ],
      cta: 'Contact Sales',
      variant: 'outline' as const,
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
            <Link href="/pricing" className="text-indigo-600 font-medium">Pricing</Link>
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

      <section className="pt-32 pb-16 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Simple, Transparent Pricing
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Start free and upgrade when you need more. No hidden fees, cancel anytime.
          </p>
        </div>
      </section>

      <section className="pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan, i) => (
              <div
                key={i}
                className={`relative rounded-2xl p-8 ${
                  plan.popular
                    ? 'bg-indigo-600 text-white shadow-2xl scale-105'
                    : 'bg-white border border-slate-200'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-amber-400 text-amber-900 text-sm font-semibold px-4 py-1 rounded-full">
                    Most Popular
                  </div>
                )}

                <h3 className={`text-xl font-bold mb-2 ${plan.popular ? 'text-white' : 'text-slate-900'}`}>
                  {plan.name}
                </h3>
                <p className={`text-sm mb-4 ${plan.popular ? 'text-indigo-200' : 'text-slate-500'}`}>
                  {plan.description}
                </p>
                <div className="mb-6">
                  <span className={`text-4xl font-bold ${plan.popular ? 'text-white' : 'text-slate-900'}`}>
                    {plan.price}
                  </span>
                  <span className={`text-sm ${plan.popular ? 'text-indigo-200' : 'text-slate-500'}`}>
                    {plan.period}
                  </span>
                </div>

                <Link href="/register">
                  <Button
                    variant={plan.variant}
                    className="w-full mb-8"
                    size="lg"
                  >
                    {plan.cta}
                  </Button>
                </Link>

                <ul className="space-y-3">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-3">
                      {feature.included ? (
                        <Check className={`w-5 h-5 flex-shrink-0 ${plan.popular ? 'text-green-300' : 'text-green-600'}`} />
                      ) : (
                        <X className={`w-5 h-5 flex-shrink-0 ${plan.popular ? 'text-indigo-300' : 'text-slate-300'}`} />
                      )}
                      <span className={
                        feature.included
                          ? plan.popular ? 'text-white' : 'text-slate-700'
                          : plan.popular ? 'text-indigo-300' : 'text-slate-400'
                      }>
                        {feature.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-slate-50">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
          <div className="space-y-4 text-left">
            {[
              { q: 'Can I cancel anytime?', a: 'Yes, you can cancel your subscription at any time. You will continue to have access until the end of your billing period.' },
              { q: 'Do you offer refunds?', a: 'We offer a 7-day money-back guarantee for all paid plans. No questions asked.' },
              { q: 'Can I switch plans?', a: 'You can upgrade or downgrade your plan at any time. Changes take effect immediately.' },
              { q: 'Is my data secure?', a: 'Absolutely. All data is encrypted and stored securely. We never share your information with third parties.' },
            ].map((faq, i) => (
              <div key={i} className="bg-white rounded-xl p-6 border border-slate-200">
                <h3 className="font-semibold text-slate-900 mb-2">{faq.q}</h3>
                <p className="text-slate-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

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
                <li><Link href="/#features" className="hover:text-white transition-colors">Features</Link></li>
                <li><Link href="/pricing" className="hover:text-white transition-colors">Pricing</Link></li>
                <li><Link href="/#templates" className="hover:text-white transition-colors">Templates</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Company</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><Link href="/about" className="hover:text-white transition-colors">About</Link></li>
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
