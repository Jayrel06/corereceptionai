import Button from '@/components/ui/Button';
import Link from 'next/link';
import { Phone, Clock, Users, ArrowRight, Check, Zap, TrendingUp, Shield } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section - Clean, Professional, Stripe-Inspired */}
      <section id="home" className="relative bg-white px-4 py-24 sm:px-6 lg:px-8 lg:py-32 overflow-hidden border-b border-slate-200">
        {/* Subtle background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-50/50 via-transparent to-transparent"></div>

        <div className="relative mx-auto max-w-5xl">
          <div className="text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 border border-blue-200 rounded-full text-sm font-medium text-blue-700 mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              Taking 10 New Clients This Month
            </div>

            {/* Headline - 60px desktop, 40px mobile */}
            <h1 className="text-5xl md:text-7xl font-bold text-slate-900 text-balance leading-tight tracking-tight">
              Scale Your Business With AI<span className="text-blue-600">—</span>
              <span className="block mt-2 bg-gradient-to-r from-blue-600 via-blue-500 to-blue-600 bg-clip-text text-transparent">Without Hiring</span>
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

            {/* CTA Buttons - Enhanced */}
            <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="https://calendly.com/jasonriello-corereceptionai/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center px-8 py-4 bg-blue-600 text-white text-lg font-semibold rounded-xl hover:bg-blue-700 transition-all hover:-translate-y-1 shadow-lg shadow-blue-600/30 hover:shadow-xl hover:shadow-blue-600/40"
              >
                Book Free Strategy Call
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </a>

              <Link
                href="/services"
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-slate-700 text-lg font-semibold rounded-xl border border-slate-300 hover:border-slate-400 hover:bg-slate-50 transition-all shadow-sm"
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

      {/* Problem Statement Section - Clean, Professional */}
      <section className="relative py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-slate-50 border-b border-slate-200">
        <div className="relative mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-1.5 bg-red-50 border border-red-200 rounded-full text-sm font-medium text-red-700 mb-6">
              The Hidden Cost
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Your Business Is Losing Revenue<br className="hidden sm:block" /> <span className="text-red-600">Right Now</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Every missed call, delayed follow-up, and manual task is costing you money
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {/* Problem Card 1 */}
            <div className="bg-white border border-slate-200 rounded-xl p-8 hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-center w-12 h-12 bg-red-50 rounded-lg mb-6">
                <Phone className="h-6 w-6 text-red-600" />
              </div>
              <div className="space-y-3">
                <div className="text-5xl font-bold text-slate-900">
                  68%
                </div>
                <p className="text-xl font-semibold text-slate-900">
                  of calls go to voicemail
                </p>
                <div className="pt-4 border-t border-slate-200">
                  <p className="text-red-600 font-semibold text-base">
                    $15K-$35K lost revenue/year
                  </p>
                </div>
              </div>
            </div>

            {/* Problem Card 2 */}
            <div className="bg-white border border-slate-200 rounded-xl p-8 hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-center w-12 h-12 bg-orange-50 rounded-lg mb-6">
                <Clock className="h-6 w-6 text-orange-600" />
              </div>
              <div className="space-y-3">
                <div className="text-5xl font-bold text-slate-900">
                  15-25
                </div>
                <p className="text-xl font-semibold text-slate-900">
                  hours/week on admin tasks
                </p>
                <div className="pt-4 border-t border-slate-200">
                  <p className="text-orange-600 font-semibold text-base">
                    Time not spent growing business
                  </p>
                </div>
              </div>
            </div>

            {/* Problem Card 3 */}
            <div className="bg-white border border-slate-200 rounded-xl p-8 hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-center w-12 h-12 bg-amber-50 rounded-lg mb-6">
                <Users className="h-6 w-6 text-amber-600" />
              </div>
              <div className="space-y-3">
                <div className="text-5xl font-bold text-slate-900">
                  Lost
                </div>
                <p className="text-xl font-semibold text-slate-900">
                  Inconsistent follow-up
                </p>
                <div className="pt-4 border-t border-slate-200">
                  <p className="text-amber-600 font-semibold text-base">
                    Customers go to competitors
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Competitor Comparison Table */}
      <section className="py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-block px-4 py-1.5 bg-blue-50 border border-blue-200 rounded-full text-sm font-medium text-blue-700 mb-6">
              Compare Solutions
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              AI Receptionist vs <span className="text-blue-600">Your Current Solution</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              See how AI compares to traditional answering services and full-time employees
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse bg-white rounded-2xl overflow-hidden shadow-xl">
              <thead>
                <tr className="bg-slate-50 border-b-2 border-slate-200">
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Solution</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-slate-900">Monthly Cost</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-slate-900">24/7 Available</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-slate-900">Books Appointments</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-slate-900">Setup Time</th>
                </tr>
              </thead>
              <tbody>
                {/* AI Receptionist - Highlighted */}
                <tr className="bg-gradient-to-r from-blue-50 to-white border-2 border-blue-600">
                  <td className="px-6 py-5 font-bold text-blue-600 flex items-center gap-2">
                    <span className="text-lg">⭐</span> AI Receptionist
                  </td>
                  <td className="px-6 py-5 text-center font-semibold text-slate-900">$200</td>
                  <td className="px-6 py-5 text-center text-2xl">✅</td>
                  <td className="px-6 py-5 text-center text-2xl">✅</td>
                  <td className="px-6 py-5 text-center font-medium text-green-600">1-2 weeks</td>
                </tr>

                {/* Answering Service */}
                <tr className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-5 text-slate-700">Answering Service</td>
                  <td className="px-6 py-5 text-center font-semibold text-red-600">$600+</td>
                  <td className="px-6 py-5 text-center text-2xl">✅</td>
                  <td className="px-6 py-5 text-center text-2xl opacity-30">❌</td>
                  <td className="px-6 py-5 text-center text-slate-600">2-3 weeks</td>
                </tr>

                {/* Full-Time Employee */}
                <tr className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-5 text-slate-700">Full-Time Employee</td>
                  <td className="px-6 py-5 text-center font-semibold text-red-600">$3,500+</td>
                  <td className="px-6 py-5 text-center text-2xl opacity-30">❌</td>
                  <td className="px-6 py-5 text-center text-2xl">✅</td>
                  <td className="px-6 py-5 text-center text-slate-600">4-6 weeks</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-center mt-6 text-sm text-slate-500">
            * Costs based on industry averages for small-medium businesses
          </p>

          <div className="text-center mt-10">
            <a
              href="https://calendly.com/jasonriello-corereceptionai/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-8 py-4 bg-blue-600 text-white text-lg font-semibold rounded-xl hover:bg-blue-700 transition-all hover:-translate-y-1 shadow-lg shadow-blue-600/30 hover:shadow-xl hover:shadow-blue-600/40 group"
            >
              See If AI Is Right For You
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </section>

      {/* Service Cards Section - Clean, Professional */}
      <section id="services" className="py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-slate-50 border-b border-slate-200">

        <div className="relative mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-1.5 bg-blue-50 border border-blue-200 rounded-full text-sm font-medium text-blue-700 mb-6">
              Our Services
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Complete AI Operations <span className="text-blue-600">Transformation</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              From simple call answering to full business automation—built specifically for your industry
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {/* Service Card 1 - AI Receptionist */}
            <div className="group bg-white border border-slate-200 rounded-2xl p-8 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
              <div className="mb-6">
                <h3 className="text-h4 text-slate-900 mb-2">AI Receptionist</h3>
                <p className="text-slate-600">Perfect entry point for automation</p>
              </div>

              <ul className="space-y-4 mb-8">
                <li className="flex items-start">
                  <div className="flex-shrink-0 w-6 h-6 bg-blue-50 rounded-full flex items-center justify-center mt-0.5">
                    <Check className="h-4 w-4 text-blue-600" />
                  </div>
                  <span className="ml-3 text-slate-700">24/7 call answering with natural conversations</span>
                </li>
                <li className="flex items-start">
                  <div className="flex-shrink-0 w-6 h-6 bg-blue-50 rounded-full flex items-center justify-center mt-0.5">
                    <Check className="h-4 w-4 text-blue-600" />
                  </div>
                  <span className="ml-3 text-slate-700">Appointment scheduling & calendar sync</span>
                </li>
                <li className="flex items-start">
                  <div className="flex-shrink-0 w-6 h-6 bg-blue-50 rounded-full flex items-center justify-center mt-0.5">
                    <Check className="h-4 w-4 text-blue-600" />
                  </div>
                  <span className="ml-3 text-slate-700">Emergency call routing & escalation</span>
                </li>
              </ul>

              <div className="border-t border-slate-200 pt-6 mb-6">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-slate-900">$200</span>
                  <span className="text-slate-600">/month</span>
                </div>
                <p className="text-sm text-slate-500 mt-1">48-hour setup</p>
              </div>

              <Link href="/services/ai-receptionist" className="inline-flex items-center justify-center w-full px-6 py-3 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 transition-all shadow-sm group">
                Learn More
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Service Card 2 - Lead Scoring (Featured) */}
            <div className="group relative bg-gradient-to-br from-blue-50 to-white border-2 border-blue-600 rounded-2xl p-8 hover:shadow-2xl hover:shadow-blue-600/20 hover:-translate-y-2 transition-all duration-300">
              <div className="mb-6">
                <div className="inline-block px-3 py-1 bg-blue-600 text-white text-xs font-semibold rounded-full mb-3">
                  MOST POPULAR
                </div>
                <h3 className="text-h4 text-slate-900 mb-2">Lead Scoring</h3>
                <p className="text-slate-600">Focus on high-value opportunities</p>
              </div>

              <ul className="space-y-4 mb-8">
                <li className="flex items-start">
                  <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mt-0.5">
                    <Check className="h-4 w-4 text-blue-600" />
                  </div>
                  <span className="ml-3 text-slate-700">Automatic lead qualification</span>
                </li>
                <li className="flex items-start">
                  <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mt-0.5">
                    <Check className="h-4 w-4 text-blue-600" />
                  </div>
                  <span className="ml-3 text-slate-700">Smart routing to right team member</span>
                </li>
                <li className="flex items-start">
                  <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mt-0.5">
                    <Check className="h-4 w-4 text-blue-600" />
                  </div>
                  <span className="ml-3 text-slate-700">Automated nurture sequences</span>
                </li>
                <li className="flex items-start">
                  <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mt-0.5">
                    <Check className="h-4 w-4 text-blue-600" />
                  </div>
                  <span className="ml-3 text-slate-700">CRM integration</span>
                </li>
              </ul>

              <div className="border-t border-slate-200 pt-6 mb-6">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-slate-900">$500-$1,500</span>
                </div>
                <p className="text-sm text-slate-600 mt-1">One-time setup, 3-5 days</p>
              </div>

              <Link href="/services/lead-scoring" className="inline-flex items-center justify-center w-full px-6 py-3 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 transition-all shadow-sm group">
                See Examples
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Service Card 3 - Custom Automation */}
            <div className="group bg-white border border-slate-200 rounded-2xl p-8 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
              <div className="mb-6">
                <h3 className="text-h4 text-slate-900 mb-2">Custom Automation</h3>
                <p className="text-slate-600">Build exactly what you need</p>
              </div>

              <ul className="space-y-4 mb-8">
                <li className="flex items-start">
                  <div className="flex-shrink-0 w-6 h-6 bg-blue-50 rounded-full flex items-center justify-center mt-0.5">
                    <Check className="h-4 w-4 text-blue-600" />
                  </div>
                  <span className="ml-3 text-slate-700">Full system integration</span>
                </li>
                <li className="flex items-start">
                  <div className="flex-shrink-0 w-6 h-6 bg-blue-50 rounded-full flex items-center justify-center mt-0.5">
                    <Check className="h-4 w-4 text-blue-600" />
                  </div>
                  <span className="ml-3 text-slate-700">Industry-specific workflows</span>
                </li>
                <li className="flex items-start">
                  <div className="flex-shrink-0 w-6 h-6 bg-blue-50 rounded-full flex items-center justify-center mt-0.5">
                    <Check className="h-4 w-4 text-blue-600" />
                  </div>
                  <span className="ml-3 text-slate-700">Ongoing optimization</span>
                </li>
              </ul>

              <div className="border-t border-slate-200 pt-6 mb-6">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-slate-900">Custom</span>
                </div>
                <p className="text-sm text-slate-500 mt-1">Quote based on scope</p>
              </div>

              <Link href="/contact" className="inline-flex items-center justify-center w-full px-6 py-3 bg-white text-blue-600 text-sm font-semibold rounded-lg border-2 border-blue-600 hover:bg-slate-50 transition-all shadow-sm group">
                Book Consultation
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>


      {/* ROI Calculator Section - Enhanced with visual depth */}
      <section id="calculator" className="py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-slate-50 border-b border-slate-200">

        <div className="relative max-w-4xl mx-auto text-center">
          <div className="inline-block px-4 py-1.5 bg-green-50 border border-green-200 rounded-full text-sm font-medium text-green-700 mb-6">
            Free ROI Analysis
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            Calculate Your <span className="text-blue-600">ROI</span>
          </h2>
          <p className="text-xl text-slate-600 mb-12 max-w-2xl mx-auto">
            See exactly how much revenue you're losing to missed calls and manual processes
          </p>

          {/* Stats preview cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
              <div className="text-3xl font-bold text-blue-600 mb-2">15-25 hrs</div>
              <p className="text-sm text-slate-600">Saved per week</p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
              <div className="text-3xl font-bold text-green-600 mb-2">$15K+</div>
              <p className="text-sm text-slate-600">Revenue recovered</p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
              <div className="text-3xl font-bold text-purple-600 mb-2">1-2 weeks</div>
              <p className="text-sm text-slate-600">To full deployment</p>
            </div>
          </div>

          <a
            href="https://calendly.com/jasonriello-corereceptionai/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-8 py-4 bg-blue-600 text-white text-lg font-semibold rounded-xl hover:bg-blue-700 transition-all hover:-translate-y-1 shadow-lg shadow-blue-600/30 hover:shadow-xl hover:shadow-blue-600/40 group"
          >
            Book Free ROI Analysis
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </a>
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
            <div className="bg-white border border-slate-200 rounded-xl p-8 hover:shadow-lg hover:border-blue-200 transition-all">
              <h3 className="text-xl font-semibold text-slate-900 mb-3">
                How quickly can you get our AI receptionist live?
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Most AI receptionist implementations are live within 1-2 weeks. We start with a discovery call to understand your business, then build and test the system before going live.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-8 hover:shadow-lg hover:border-blue-200 transition-all">
              <h3 className="text-xl font-semibold text-slate-900 mb-3">
                Do you work with businesses outside of HVAC, roofing, and plumbing?
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Yes. While we specialize in service businesses, our automation solutions work for any business that handles customer calls, appointments, and follow-ups.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-8 hover:shadow-lg hover:border-blue-200 transition-all">
              <h3 className="text-xl font-semibold text-slate-900 mb-3">
                What if the AI can't handle a complex question?
              </h3>
              <p className="text-slate-600 leading-relaxed">
                The AI is trained to recognize when it needs human help. It will politely transfer urgent or complex calls to your team, while handling routine questions and bookings automatically.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-8 hover:shadow-lg hover:border-blue-200 transition-all">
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

      {/* Why CoreReceptionAI - Founder Section - Enhanced */}
      <section id="about" className="py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-slate-50 border-b border-slate-200">

        <div className="relative mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <div className="inline-block px-4 py-1.5 bg-blue-50 border border-blue-200 rounded-full text-sm font-medium text-blue-700 mb-6">
              The CoreReceptionAI Difference
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Built by a Founder <span className="text-blue-600">Who Gets It</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-10">
            <div className="bg-white border border-slate-200 rounded-xl p-8 text-center hover:shadow-lg hover:-translate-y-1 transition-all">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-blue-600/30">
                <Shield className="h-7 w-7 text-white" />
              </div>
              <p className="text-base text-slate-700 font-semibold">Every system personally built by Jason</p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-8 text-center hover:shadow-lg hover:-translate-y-1 transition-all">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-blue-600/30">
                <Zap className="h-7 w-7 text-white" />
              </div>
              <p className="text-base text-slate-700 font-semibold">No templates, no agencies, no guesswork</p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-8 text-center hover:shadow-lg hover:-translate-y-1 transition-all">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-blue-600/30">
                <TrendingUp className="h-7 w-7 text-white" />
              </div>
              <p className="text-base text-slate-700 font-semibold">Your business is unique—your AI should be too</p>
            </div>
          </div>

          <div className="text-center">
            <Link href="/about" className="inline-flex items-center justify-center px-8 py-3 bg-white text-blue-600 text-base font-semibold rounded-lg border-2 border-blue-600 hover:bg-slate-50 transition-all shadow-sm group">
              Meet Jason
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works - Process/Stats - Enhanced */}
      <section id="process" className="py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white border-b border-slate-200">

        <div className="relative mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <div className="inline-block px-4 py-1.5 bg-blue-50 border border-blue-200 rounded-full text-sm font-medium text-blue-700 mb-6">
              Why Choose Us
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              The CoreReceptionAI <span className="text-blue-600">Advantage</span>
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="group bg-white border-2 border-blue-600 rounded-2xl p-8 hover:shadow-2xl hover:shadow-blue-600/20 hover:-translate-y-1 transition-all text-center">
              <div className="text-6xl font-bold bg-gradient-to-r from-blue-600 to-blue-500 bg-clip-text text-transparent mb-4">
                1-2 weeks
              </div>
              <p className="text-xl font-semibold text-slate-900 mb-2">Fast Implementation</p>
              <p className="text-sm text-slate-600">Most projects delivered quickly</p>
            </div>

            <div className="group bg-white border-2 border-blue-600 rounded-2xl p-8 hover:shadow-2xl hover:shadow-blue-600/20 hover:-translate-y-1 transition-all text-center">
              <div className="text-6xl font-bold bg-gradient-to-r from-blue-600 to-blue-500 bg-clip-text text-transparent mb-4">
                Direct
              </div>
              <p className="text-xl font-semibold text-slate-900 mb-2">Founder Access</p>
              <p className="text-sm text-slate-600">Work directly with Jason</p>
            </div>

            <div className="group bg-white border-2 border-blue-600 rounded-2xl p-8 hover:shadow-2xl hover:shadow-blue-600/20 hover:-translate-y-1 transition-all text-center">
              <div className="text-6xl font-bold bg-gradient-to-r from-blue-600 to-blue-500 bg-clip-text text-transparent mb-4">
                Industry
              </div>
              <p className="text-xl font-semibold text-slate-900 mb-2">Specific Solutions</p>
              <p className="text-sm text-slate-600">Built for your business</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA - Enhanced with dramatic visual impact */}
      <section id="contact" className="relative py-24 lg:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
        {/* Animated gradient orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl"></div>

        {/* Grid pattern overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:64px_64px]"></div>

        <div className="relative mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/30 rounded-full text-sm font-medium text-blue-400 mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            Limited Availability
          </div>

          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Ready to Scale <span className="bg-gradient-to-r from-blue-400 via-blue-300 to-blue-400 bg-clip-text text-transparent">Without Hiring?</span>
          </h2>

          <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed">
            Book a 30-minute strategy call to see exactly how AI can transform your operations
          </p>

          <a
            href="https://calendly.com/jasonriello-corereceptionai/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-10 py-5 bg-gradient-to-r from-blue-600 to-blue-500 text-white text-lg font-semibold rounded-xl hover:from-blue-500 hover:to-blue-400 transition-all hover:-translate-y-1 shadow-2xl shadow-blue-600/50 hover:shadow-blue-500/60 group"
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
