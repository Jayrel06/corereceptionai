import Link from'next/link';
import { Check, ArrowRight } from 'lucide-react';

export default function ServicesPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section with Gradient */}
      <section className="relative bg-gradient-to-br from-navy-900 via-slate-900 to-navy-900 px-4 py-24 sm:px-6 lg:px-8 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.1)_0%,transparent_65%)]"></div>
        <div className="relative mx-auto max-w-5xl">
          <div className="text-center">
            <h1 className="text-5xl sm:text-6xl font-bold text-white mb-6">AI Operations Services</h1>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">Start with what you need most. Scale from there. Every service is designed to work independently or as part of a complete system.</p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="px-4 py-20 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">

            {/* Service 1 - Website Development */}
            <div className="group bg-white border border-slate-200 rounded-2xl p-8 hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 hover:border-primary-200">
              <div className="mb-6">
                <h3 className="text-h4 text-text-primary mb-2">Website Development</h3>
                <p className="text-body-sm text-text-tertiary">Professional site that converts</p>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start">
                  <div className="flex-shrink-0 w-5 h-5 bg-primary-50 rounded-full flex items-center justify-center mt-0.5">
                    <Check className="h-3 w-3 text-primary" />
                  </div>
                  <span className="ml-3 text-body-sm text-text-secondary">Custom design & development</span>
                </li>
                <li className="flex items-start">
                  <div className="flex-shrink-0 w-5 h-5 bg-primary-50 rounded-full flex items-center justify-center mt-0.5">
                    <Check className="h-3 w-3 text-primary" />
                  </div>
                  <span className="ml-3 text-body-sm text-text-secondary">Mobile-optimized & fast</span>
                </li>
                <li className="flex items-start">
                  <div className="flex-shrink-0 w-5 h-5 bg-primary-50 rounded-full flex items-center justify-center mt-0.5">
                    <Check className="h-3 w-3 text-primary" />
                  </div>
                  <span className="ml-3 text-body-sm text-text-secondary">SEO & analytics included</span>
                </li>
                <li className="flex items-start">
                  <div className="flex-shrink-0 w-5 h-5 bg-primary-50 rounded-full flex items-center justify-center mt-0.5">
                    <Check className="h-3 w-3 text-primary" />
                  </div>
                  <span className="ml-3 text-body-sm text-text-secondary">1-2 week delivery</span>
                </li>
              </ul>
              <div className="border-t border-slate-200 pt-6 mb-6">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-text-primary">$1,000-$3,000</span>
                </div>
                <p className="text-body-sm text-text-tertiary mt-1">One-time fee</p>
              </div>
              <Link href="/contact" className="inline-flex items-center justify-center w-full px-6 py-3 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary-dark hover:-translate-y-0.5 transition-all duration-200 shadow-button group">
                Get Started
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Service 2 - AI Receptionist (Featured) */}
            <div className="group relative bg-gradient-to-br from-primary-50 to-white border-2 border-primary rounded-2xl p-8 hover:shadow-glow hover:-translate-y-2 transition-all duration-300 animate-fade-in">
              <div className="mb-6">
                <div className="badge badge-primary mb-3">MOST POPULAR</div>
                <h3 className="text-h4 text-text-primary mb-2">AI Receptionist</h3>
                <p className="text-body-sm text-text-tertiary">Never miss a call again</p>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start">
                  <div className="flex-shrink-0 w-5 h-5 bg-primary-100 rounded-full flex items-center justify-center mt-0.5">
                    <Check className="h-3 w-3 text-primary" />
                  </div>
                  <span className="ml-3 text-body-sm text-text-secondary">24/7 call answering</span>
                </li>
                <li className="flex items-start">
                  <div className="flex-shrink-0 w-5 h-5 bg-primary-100 rounded-full flex items-center justify-center mt-0.5">
                    <Check className="h-3 w-3 text-primary" />
                  </div>
                  <span className="ml-3 text-body-sm text-text-secondary">Appointment booking</span>
                </li>
                <li className="flex items-start">
                  <div className="flex-shrink-0 w-5 h-5 bg-primary-100 rounded-full flex items-center justify-center mt-0.5">
                    <Check className="h-3 w-3 text-primary" />
                  </div>
                  <span className="ml-3 text-body-sm text-text-secondary">Call routing & escalation</span>
                </li>
                <li className="flex items-start">
                  <div className="flex-shrink-0 w-5 h-5 bg-primary-100 rounded-full flex items-center justify-center mt-0.5">
                    <Check className="h-3 w-3 text-primary" />
                  </div>
                  <span className="ml-3 text-body-sm text-text-secondary">48-hour setup</span>
                </li>
              </ul>
              <div className="border-t border-slate-200 pt-6 mb-6">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-text-primary">$200</span>
                  <span className="text-text-tertiary">/month</span>
                </div>
                <p className="text-body-sm text-text-tertiary mt-1">+ $1,000 setup</p>
              </div>
              <Link href="/contact" className="inline-flex items-center justify-center w-full px-6 py-3 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary-dark hover:-translate-y-0.5 transition-all duration-200 shadow-button hover:shadow-glow-sm group">
                Get Started
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Service 3 - Custom Workflow */}
            <div className="group bg-white border border-slate-200 rounded-2xl p-8 hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 hover:border-primary-200">
              <div className="mb-6">
                <h3 className="text-h4 text-text-primary mb-2">Custom Workflow</h3>
                <p className="text-body-sm text-text-tertiary">Automate your unique process</p>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start">
                  <div className="flex-shrink-0 w-5 h-5 bg-primary-50 rounded-full flex items-center justify-center mt-0.5">
                    <Check className="h-3 w-3 text-primary" />
                  </div>
                  <span className="ml-3 text-body-sm text-text-secondary">Lead qualification & routing</span>
                </li>
                <li className="flex items-start">
                  <div className="flex-shrink-0 w-5 h-5 bg-primary-50 rounded-full flex items-center justify-center mt-0.5">
                    <Check className="h-3 w-3 text-primary" />
                  </div>
                  <span className="ml-3 text-body-sm text-text-secondary">CRM integration</span>
                </li>
                <li className="flex items-start">
                  <div className="flex-shrink-0 w-5 h-5 bg-primary-50 rounded-full flex items-center justify-center mt-0.5">
                    <Check className="h-3 w-3 text-primary" />
                  </div>
                  <span className="ml-3 text-body-sm text-text-secondary">Follow-up automation</span>
                </li>
                <li className="flex items-start">
                  <div className="flex-shrink-0 w-5 h-5 bg-primary-50 rounded-full flex items-center justify-center mt-0.5">
                    <Check className="h-3 w-3 text-primary" />
                  </div>
                  <span className="ml-3 text-body-sm text-text-secondary">Custom to your business</span>
                </li>
              </ul>
              <div className="border-t border-slate-200 pt-6 mb-6">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-text-primary">$5,000-$10,000</span>
                </div>
                <p className="text-body-sm text-text-tertiary mt-1">One-time setup</p>
              </div>
              <Link href="/contact" className="inline-flex items-center justify-center w-full px-6 py-3 bg-white text-primary text-sm font-semibold rounded-lg border-2 border-primary hover:bg-bg-tertiary hover:-translate-y-0.5 transition-all duration-200 shadow-button group">
                Get Quote
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Service 4 - Ongoing Retainer */}
            <div className="group bg-white border border-slate-200 rounded-2xl p-8 hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 hover:border-primary-200">
              <div className="mb-6">
                <h3 className="text-h4 text-text-primary mb-2">Ongoing Retainer</h3>
                <p className="text-body-sm text-text-tertiary">Continuous optimization</p>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start">
                  <div className="flex-shrink-0 w-5 h-5 bg-primary-50 rounded-full flex items-center justify-center mt-0.5">
                    <Check className="h-3 w-3 text-primary" />
                  </div>
                  <span className="ml-3 text-body-sm text-text-secondary">Monthly improvements</span>
                </li>
                <li className="flex items-start">
                  <div className="flex-shrink-0 w-5 h-5 bg-primary-50 rounded-full flex items-center justify-center mt-0.5">
                    <Check className="h-3 w-3 text-primary" />
                  </div>
                  <span className="ml-3 text-body-sm text-text-secondary">Priority support</span>
                </li>
                <li className="flex items-start">
                  <div className="flex-shrink-0 w-5 h-5 bg-primary-50 rounded-full flex items-center justify-center mt-0.5">
                    <Check className="h-3 w-3 text-primary" />
                  </div>
                  <span className="ml-3 text-body-sm text-text-secondary">Performance reporting</span>
                </li>
                <li className="flex items-start">
                  <div className="flex-shrink-0 w-5 h-5 bg-primary-50 rounded-full flex items-center justify-center mt-0.5">
                    <Check className="h-3 w-3 text-primary" />
                  </div>
                  <span className="ml-3 text-body-sm text-text-secondary">New automation rollout</span>
                </li>
              </ul>
              <div className="border-t border-slate-200 pt-6 mb-6">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-text-primary">$1,500-$3,000</span>
                  <span className="text-text-tertiary">/month</span>
                </div>
                <p className="text-body-sm text-text-tertiary mt-1">Ongoing service</p>
              </div>
              <Link href="/contact" className="inline-flex items-center justify-center w-full px-6 py-3 bg-white text-primary text-sm font-semibold rounded-lg border-2 border-primary hover:bg-bg-tertiary hover:-translate-y-0.5 transition-all duration-200 shadow-button group">
                Get Quote
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* CTA Section with Gradient */}
      <section className="relative bg-gradient-to-br from-teal-600 via-emerald-600 to-teal-700 px-4 py-20 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.1)_0%,transparent_60%)]"></div>
        <div className="relative max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Not sure where to start?</h2>
          <p className="text-xl text-teal-50 mb-8 max-w-2xl mx-auto">Book a free strategy call and I'll help you identify the highest-impact automation for your business.</p>
          <Link href="/contact" className="inline-flex items-center justify-center px-8 py-4 bg-white text-teal-700 text-lg font-semibold rounded-lg hover:bg-slate-50 hover:-translate-y-1 transition-all duration-200 shadow-glow">
            Book Free Strategy Call
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
