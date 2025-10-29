import Button from '@/components/ui/Button';
import Link from 'next/link';
import { Phone, Clock, Users, ArrowRight, Check, Zap, TrendingUp, Shield } from 'lucide-react';
import ROICalculator from '@/components/ROICalculator';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section - Clean, Professional, Premium Polish */}
      <section id="home" className="relative bg-white px-4 py-24 sm:px-6 lg:px-8 lg:py-32 overflow-hidden border-b border-slate-200">
        {/* Subtle background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-bg-secondary via-transparent to-transparent"></div>

        <div className="relative mx-auto max-w-5xl">
          <div className="text-center">
            {/* Badge with glass effect */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-50 border border-primary-200 rounded-full text-sm font-medium text-primary shadow-button mb-8 animate-fade-in animate-float">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Taking 10 New Clients This Month
            </div>

            {/* Headline - 60px desktop, 40px mobile */}
            <h1 className="text-5xl md:text-7xl font-bold text-text-primary text-balance leading-tight tracking-tight animate-fade-in-delay-1">
              Scale Your Business With AI<span className="text-primary">—</span>
              <span className="block mt-2 gradient-text">Without Hiring</span>
            </h1>

            {/* Subheadline - 20px, max 48ch */}
            <p className="mx-auto mt-8 max-w-[48ch] text-xl text-slate-600 leading-relaxed animate-fade-in-delay-2">
              Complete AI operations system: AI receptionist, workflow automation, and custom integrations—all working together to run your business 24/7.
            </p>

            {/* Secondary value prop with icons */}
            <div className="flex items-center justify-center gap-6 mt-6 text-sm text-slate-700 flex-wrap animate-fade-in-delay-3">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
                  <Check className="h-3 w-3 text-green-600" />
                </div>
                <span className="font-medium">AI call handling + automation</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
                  <Check className="h-3 w-3 text-green-600" />
                </div>
                <span className="font-medium">Custom workflow integrations</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
                  <Check className="h-3 w-3 text-green-600" />
                </div>
                <span className="font-medium">1-2 week implementation</span>
              </div>
            </div>

            {/* CTA Buttons - Premium Polish */}
            <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="https://calendly.com/jasonriello-corereceptionai/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center px-8 py-4 bg-primary text-white text-lg font-semibold rounded-xl hover:bg-primary-dark transition-all duration-200 hover:-translate-y-1 shadow-glow-sm hover:shadow-glow hover-lift hover-glow-teal active-press"
              >
                Book Free Strategy Call
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </a>

              <Link
                href="/#calculator"
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-text-secondary text-lg font-semibold rounded-xl border-2 border-slate-300 hover:border-primary hover:bg-bg-tertiary transition-all duration-200 shadow-card hover:shadow-card-hover"
              >
                Calculate Your ROI
              </Link>
            </div>

            {/* Trust indicators - enhanced */}
            <div className="mt-16 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-500">
              <div className="flex items-center gap-1.5">
                <div className="w-4 h-4 bg-slate-100 rounded-full flex items-center justify-center">
                  <Check className="h-2.5 w-2.5 text-slate-600" />
                </div>
                <span>No credit card required</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-4 h-4 bg-slate-100 rounded-full flex items-center justify-center">
                  <Check className="h-2.5 w-2.5 text-slate-600" />
                </div>
                <span>Cancel anytime</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-4 h-4 bg-slate-100 rounded-full flex items-center justify-center">
                  <Check className="h-2.5 w-2.5 text-slate-600" />
                </div>
                <span>Setup in 1-2 weeks</span>
              </div>
            </div>
          </div>
        </div>
      </section>


      <section id="services" className="py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-slate-50 border-b border-slate-200">
        <div className="relative mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-1.5 bg-primary-50 border border-primary-200 rounded-full text-sm font-medium text-primary mb-6">
              Our Services
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Complete AI Solutions <span className="gradient-text">For Your Business</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              From website to automation, everything you need to grow with AI
            </p>
          </div>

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

              <Link href="/#calculator" className="inline-flex items-center justify-center w-full px-6 py-3 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary-dark hover:-translate-y-0.5 transition-all duration-200 shadow-button group">
                Learn More
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Service 2 - AI Receptionist (Featured) */}
            <div className="group relative bg-gradient-to-br from-primary-50 to-white border-2 border-primary rounded-2xl p-8 hover:shadow-glow hover:-translate-y-2 transition-all duration-300 animate-fade-in">
              <div className="mb-6">
                <div className="badge badge-primary mb-3">
                  MOST POPULAR
                </div>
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

              <Link href="/#calculator" className="inline-flex items-center justify-center w-full px-6 py-3 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary-dark hover:-translate-y-0.5 transition-all duration-200 shadow-button hover:shadow-glow-sm group">
                Learn More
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
                </div>
                <p className="text-body-sm text-text-tertiary mt-1">Per month</p>
              </div>

              <Link href="/contact" className="inline-flex items-center justify-center w-full px-6 py-3 bg-white text-primary text-sm font-semibold rounded-lg border-2 border-primary hover:bg-bg-tertiary hover:-translate-y-0.5 transition-all duration-200 shadow-button group">
                Discuss Retainer
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>
      {/* ROI Calculator Section - Interactive */}
      <section id="calculator" className="py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-slate-50 border-b border-slate-200">
        <div className="relative max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-block px-4 py-1.5 bg-success-light border border-success rounded-full text-sm font-medium text-success-dark mb-6">
              Interactive ROI Calculator
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
              Calculate Your <span className="gradient-text">Exact ROI</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              See exactly how much revenue you're losing to missed calls and manual processes
            </p>
          </div>

          <ROICalculator />
        </div>
      </section>

      {/* Why CoreReceptionAI - Founder Section */}
      <section id="about" className="py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-bg-secondary border-b border-slate-200 pattern-hexgrid">
        <div className="relative mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <div className="badge badge-outline mb-6">
              About Jason
            </div>
            <h2 className="text-h1 text-text-primary mb-6">
              Obsessed with AI. <span className="gradient-text">Passionate About Local Business.</span>
            </h2>
          </div>

          <div className="card hover:shadow-glass transition-all duration-300">
            <div className="prose prose-lg max-w-none">
              <p className="text-body-lg text-text-secondary leading-relaxed mb-6">
                I'm Jason, and I've spent the last two years diving deep into everything AI—from large language models to automation frameworks to voice technology. What started as curiosity turned into an obsession.
              </p>

              <p className="text-body text-text-tertiary leading-relaxed mb-6">
                But here's what really drives me: watching local businesses struggle with the same problems I used to face. Missed calls. Administrative overwhelm. Not enough hours in the day. I knew AI could solve these problems, but most solutions were built for enterprises with massive budgets.
              </p>

              <p className="text-body text-text-tertiary leading-relaxed mb-6">
                So I started building custom AI solutions for service businesses—HVAC companies, roofers, contractors, professional services. Real businesses that needed real help, not generic software or cookie-cutter chatbots.
              </p>

              <p className="text-body-lg text-text-secondary font-semibold leading-relaxed">
                Every system I build is custom to your business. No templates. No outsourcing. Just me, my obsession with AI, and a genuine desire to help local businesses grow.
              </p>
            </div>

            <div className="mt-10 pt-8 border-t border-slate-200">
              <div className="grid md:grid-cols-3 gap-6 text-center">
                <div className="animate-fade-in-delay-1">
                  <div className="text-h3 text-primary mb-1">2+ Years</div>
                  <div className="text-body-sm text-text-tertiary">Deep AI Learning</div>
                </div>
                <div className="animate-fade-in-delay-2">
                  <div className="text-h3 text-primary mb-1">100% Custom</div>
                  <div className="text-body-sm text-text-tertiary">No Templates Used</div>
                </div>
                <div className="animate-fade-in-delay-3">
                  <div className="text-h3 text-primary mb-1">Local Focus</div>
                  <div className="text-body-sm text-text-tertiary">Service Businesses</div>
                </div>
              </div>
            </div>

            <div className="mt-8 text-center">
              <Link href="/about" className="inline-flex items-center justify-center px-8 py-3 bg-primary text-white text-base font-semibold rounded-lg hover:bg-primary-dark hover:-translate-y-0.5 transition-all duration-200 shadow-button hover:shadow-glow-sm group">
                Read My Full Story
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works - Process/Stats - Enhanced */}
      <section id="how-it-works" className="py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white border-b border-slate-200 pattern-noise">
      {/* Also accessible via id="how-it-works" */}

        <div className="relative mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <div className="inline-block px-4 py-1.5 bg-primary-50 border border-primary-200 rounded-full text-sm font-medium text-primary mb-6">
              Why Choose Us
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              The CoreReceptionAI <span className="gradient-text">Advantage</span>
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="group bg-white border-2 border-gold rounded-2xl p-8 hover:shadow-2xl hover:shadow-glow hover:-translate-y-1 transition-all text-center animate-fade-in-delay-1 hover-border-glow">
              <div className="text-6xl font-bold gradient-text mb-4">
                1-2 weeks
              </div>
              <p className="text-xl font-semibold text-slate-900 mb-2">Fast Implementation</p>
              <p className="text-sm text-slate-600">Most projects delivered quickly</p>
            </div>

            <div className="group bg-white border-2 border-gold rounded-2xl p-8 hover:shadow-2xl hover:shadow-glow hover:-translate-y-1 transition-all text-center animate-fade-in-delay-2 hover-border-glow">
              <div className="text-6xl font-bold gradient-text mb-4">
                Direct
              </div>
              <p className="text-xl font-semibold text-slate-900 mb-2">Founder Access</p>
              <p className="text-sm text-slate-600">Work directly with Jason</p>
            </div>

            <div className="group bg-white border-2 border-gold rounded-2xl p-8 hover:shadow-2xl hover:shadow-glow hover:-translate-y-1 transition-all text-center animate-fade-in-delay-3 hover-border-glow">
              <div className="text-6xl font-bold gradient-text mb-4">
                Custom
              </div>
              <p className="text-xl font-semibold text-slate-900 mb-2">Tailored Solutions</p>
              <p className="text-sm text-slate-600">Every workflow customized for how you actually work</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA - Footer Style */}
      <section className="relative py-20 bg-slate-900 overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900 opacity-50" />

        {/* Content */}
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          {/* Limited Availability Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full mb-6 animate-fade-in">
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
            <span className="text-sm font-medium text-white">Limited Availability</span>
          </div>

          {/* Heading */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 animate-fade-in-delay-1">
            Ready to Scale <span className="text-gold-400">Without Hiring?</span>
          </h2>

          {/* Subheading */}
          <p className="text-xl text-gray-300 mb-8 animate-fade-in-delay-2">
            Book a 30-minute strategy call to see exactly how AI can transform your operations
          </p>

          {/* CTA Button */}
          <div className="mb-8 animate-fade-in-delay-2">
            <a
              href="https://calendly.com/jasonriello-corereceptionai/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 hover:shadow-2xl hover:scale-105"
              style={{ backgroundColor: '#D4AF37', color: '#0f172a' }}
            >
              Book Your Free Call
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>

          {/* Reassurance Text */}
          <p className="text-sm text-gray-400 mb-6 animate-fade-in-delay-3">
            No sales pitch. Just a real conversation about your business.
          </p>

          {/* Three Checkmarks */}
          <div className="flex flex-wrap justify-center gap-6 text-sm animate-fade-in-delay-3">
            <div className="flex items-center gap-2 text-gray-300">
              <Check className="w-4 h-4 text-green-400" />
              <span>30-minute free consultation</span>
            </div>
            <div className="flex items-center gap-2 text-gray-300">
              <Check className="w-4 h-4 text-green-400" />
              <span>Custom ROI analysis included</span>
            </div>
            <div className="flex items-center gap-2 text-gray-300">
              <Check className="w-4 h-4 text-green-400" />
              <span>No commitment required</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
