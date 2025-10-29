import Button from '@/components/ui/Button';
import Link from 'next/link';
import { Phone, Clock, Users, ArrowRight, Check, Zap, TrendingUp, Shield } from 'lucide-react';
import SimpleROICalculator from '@/components/SimpleROICalculator';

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
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-50 border border-primary-200 rounded-full text-sm font-medium text-primary shadow-button mb-8 animate-fade-in">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Taking 10 New Clients This Month
            </div>

            {/* Headline - 60px desktop, 40px mobile */}
            <h1 className="text-5xl md:text-7xl font-bold text-text-primary text-balance leading-tight tracking-tight animate-slide-up">
              Scale Your Business With AI<span className="text-primary">—</span>
              <span className="block mt-2 gradient-text">Without Hiring</span>
            </h1>

            {/* Subheadline - 20px, max 48ch */}
            <p className="mx-auto mt-8 max-w-[48ch] text-xl text-slate-600 leading-relaxed">
              AI-powered receptionist + custom automation built specifically for your roofing, HVAC, or service business.
            </p>

            {/* Secondary value prop with icons */}
            <div className="flex items-center justify-center gap-6 mt-6 text-sm text-slate-700 flex-wrap">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
                  <Check className="h-3 w-3 text-green-600" />
                </div>
                <span className="font-medium">15-25 hrs saved/week</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
                  <Check className="h-3 w-3 text-green-600" />
                </div>
                <span className="font-medium">Never miss a customer</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
                  <Check className="h-3 w-3 text-green-600" />
                </div>
                <span className="font-medium">1-2 week setup</span>
              </div>
            </div>

            {/* CTA Buttons - Premium Polish */}
            <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="https://calendly.com/jasonriello-corereceptionai/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center px-8 py-4 bg-primary text-white text-lg font-semibold rounded-xl hover:bg-primary-dark transition-all duration-200 hover:-translate-y-1 shadow-glow-sm hover:shadow-glow"
              >
                Book Free Strategy Call
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </a>

              <Link
                href="/services"
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-text-secondary text-lg font-semibold rounded-xl border-2 border-slate-300 hover:border-primary hover:bg-bg-tertiary transition-all duration-200 shadow-card hover:shadow-card-hover"
              >
                View Our Services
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

      {/* Problem Statement Section - Enhanced with Visual Hierarchy */}
      <section className="relative py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-bg-secondary border-b border-slate-200">
        <div className="relative mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <div className="badge badge-outline mb-6 text-error border-error-light bg-error-light">
              The Hidden Cost
            </div>
            <h2 className="text-h1 text-text-primary mb-4">
              Your Business Is Losing Revenue<br className="hidden sm:block" /> <span className="text-error">Right Now</span>
            </h2>
            <p className="text-body-lg text-text-tertiary max-w-2xl mx-auto">
              Every missed call, delayed follow-up, and manual task is costing you money
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {/* Problem Card 1 */}
            <div className="group bg-white border-2 border-slate-200 rounded-2xl p-8 hover:border-error hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1">
              <div className="flex items-center justify-center w-14 h-14 bg-error-light rounded-xl mb-6 group-hover:scale-110 transition-transform duration-300">
                <Phone className="h-7 w-7 text-error" />
              </div>
              <div className="space-y-3">
                <div className="text-display text-text-primary leading-none">
                  68%
                </div>
                <p className="text-h4 text-text-primary">
                  of calls go to voicemail
                </p>
                <div className="pt-4 border-t border-slate-200">
                  <p className="text-error font-semibold text-body">
                    $15K-$35K lost revenue/year
                  </p>
                </div>
              </div>
            </div>

            {/* Problem Card 2 */}
            <div className="group bg-white border-2 border-slate-200 rounded-2xl p-8 hover:border-warning hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1">
              <div className="flex items-center justify-center w-14 h-14 bg-warning-light rounded-xl mb-6 group-hover:scale-110 transition-transform duration-300">
                <Clock className="h-7 w-7 text-warning" />
              </div>
              <div className="space-y-3">
                <div className="text-display text-text-primary leading-none">
                  15-25
                </div>
                <p className="text-h4 text-text-primary">
                  hours/week on admin tasks
                </p>
                <div className="pt-4 border-t border-slate-200">
                  <p className="text-warning font-semibold text-body">
                    Time not spent growing business
                  </p>
                </div>
              </div>
            </div>

            {/* Problem Card 3 */}
            <div className="group bg-white border-2 border-slate-200 rounded-2xl p-8 hover:border-warning hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1">
              <div className="flex items-center justify-center w-14 h-14 bg-warning-light rounded-xl mb-6 group-hover:scale-110 transition-transform duration-300">
                <Users className="h-7 w-7 text-warning" />
              </div>
              <div className="space-y-3">
                <div className="text-display text-text-primary leading-none">
                  Lost
                </div>
                <p className="text-h4 text-text-primary">
                  Inconsistent follow-up
                </p>
                <div className="pt-4 border-t border-slate-200">
                  <p className="text-warning font-semibold text-body">
                    Customers go to competitors
                  </p>
                </div>
              </div>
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

          <SimpleROICalculator />
        </div>
      </section>

      {/* FAQ Section - Enhanced with card layout */}
      <section id="faq" className="py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white border-b border-slate-200">

        <div className="relative max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-block px-4 py-1.5 bg-slate-100 border border-slate-200 rounded-full text-sm font-medium text-slate-700 mb-6">
              Common Questions
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            <div className="bg-white border border-slate-200 rounded-xl p-8 hover:shadow-lg hover:border-gold transition-all">
              <h3 className="text-xl font-semibold text-slate-900 mb-3">
                How quickly can you get our AI receptionist live?
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Most AI receptionist implementations are live within 1-2 weeks. We start with a discovery call to understand your business, then build and test the system before going live.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-8 hover:shadow-lg hover:border-gold transition-all">
              <h3 className="text-xl font-semibold text-slate-900 mb-3">
                Do you work with businesses outside of HVAC, roofing, and plumbing?
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Yes. While we specialize in service businesses, our automation solutions work for any business that handles customer calls, appointments, and follow-ups.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-8 hover:shadow-lg hover:border-gold transition-all">
              <h3 className="text-xl font-semibold text-slate-900 mb-3">
                What if the AI can't handle a complex question?
              </h3>
              <p className="text-slate-600 leading-relaxed">
                The AI is trained to recognize when it needs human help. It will politely transfer urgent or complex calls to your team, while handling routine questions and bookings automatically.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-8 hover:shadow-lg hover:border-gold transition-all">
              <h3 className="text-xl font-semibold text-slate-900 mb-3">
                How does pricing work?
              </h3>
              <p className="text-slate-600 leading-relaxed">
                AI Receptionist starts at $1,000 setup + $200/month. Websites range from $1,000-$3,000. Custom automation is $5,000-$10,000 depending on scope. Every project starts with a free consultation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why CoreReceptionAI - Founder Section */}
      <section id="about" className="py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-bg-secondary border-b border-slate-200">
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
                <div>
                  <div className="text-h3 text-primary mb-1">2+ Years</div>
                  <div className="text-body-sm text-text-tertiary">Deep AI Learning</div>
                </div>
                <div>
                  <div className="text-h3 text-primary mb-1">100% Custom</div>
                  <div className="text-body-sm text-text-tertiary">No Templates Used</div>
                </div>
                <div>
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
      <section id="process" className="py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white border-b border-slate-200">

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
            <div className="group bg-white border-2 border-gold rounded-2xl p-8 hover:shadow-2xl hover:shadow-glow hover:-translate-y-1 transition-all text-center">
              <div className="text-6xl font-bold gradient-text mb-4">
                1-2 weeks
              </div>
              <p className="text-xl font-semibold text-slate-900 mb-2">Fast Implementation</p>
              <p className="text-sm text-slate-600">Most projects delivered quickly</p>
            </div>

            <div className="group bg-white border-2 border-gold rounded-2xl p-8 hover:shadow-2xl hover:shadow-glow hover:-translate-y-1 transition-all text-center">
              <div className="text-6xl font-bold gradient-text mb-4">
                Direct
              </div>
              <p className="text-xl font-semibold text-slate-900 mb-2">Founder Access</p>
              <p className="text-sm text-slate-600">Work directly with Jason</p>
            </div>

            <div className="group bg-white border-2 border-gold rounded-2xl p-8 hover:shadow-2xl hover:shadow-glow hover:-translate-y-1 transition-all text-center">
              <div className="text-6xl font-bold gradient-text mb-4">
                Industry
              </div>
              <p className="text-xl font-semibold text-slate-900 mb-2">Specific Solutions</p>
              <p className="text-sm text-slate-600">Built for your business</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA - Enhanced with dramatic visual impact */}
      <section id="contact" className="relative py-24 lg:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary via-primary-light to-primary overflow-hidden">
        {/* Animated gradient orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-teal/20 rounded-full blur-3xl"></div>

        {/* Grid pattern overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:64px_64px]"></div>

        <div className="relative mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gold/10 border border-gold/30 rounded-full text-sm font-medium text-gold-light mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-gold"></span>
            </span>
            Limited Availability
          </div>

          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Ready to Scale <span className="bg-gradient-to-r from-gold-light via-gold to-gold-light bg-clip-text text-transparent">Without Hiring?</span>
          </h2>

          <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed">
            Book a 30-minute strategy call to see exactly how AI can transform your operations
          </p>

          <a
            href="https://calendly.com/jasonriello-corereceptionai/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-10 py-5 bg-gradient-to-r from-gold to-gold-dark text-primary text-lg font-semibold rounded-xl hover:from-gold-light hover:to-gold transition-all hover:-translate-y-1 shadow-2xl shadow-glow hover:shadow-glow group"
          >
            Book Your Free Call
            <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-1 transition-transform" />
          </a>

          <p className="mt-8 text-sm text-slate-400">
            No sales pitch. Just a real conversation about your business.
          </p>

          {/* Trust indicators */}
          <div className="flex flex-wrap items-center justify-center gap-6 mt-12 text-xs text-slate-400">
            <div className="flex items-center gap-1.5">
              <div className="w-4 h-4 bg-slate-700 rounded-full flex items-center justify-center">
                <Check className="h-2.5 w-2.5 text-slate-300" />
              </div>
              <span>30-minute free consultation</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-4 h-4 bg-slate-700 rounded-full flex items-center justify-center">
                <Check className="h-2.5 w-2.5 text-slate-300" />
              </div>
              <span>Custom ROI analysis included</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-4 h-4 bg-slate-700 rounded-full flex items-center justify-center">
                <Check className="h-2.5 w-2.5 text-slate-300" />
              </div>
              <span>No commitment required</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
