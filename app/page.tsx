import Button from '@/components/ui/Button';
import Link from 'next/link';
import { Phone, Clock, Users, ArrowRight, Check, Zap, TrendingUp, Shield } from 'lucide-react';
import Navigation from './components/Navigation';

export default function HomePage() {
  return (
    <>
      <Navigation />
    <div className="min-h-screen pt-16">
      {/* Hero Section - Premium Dark Gradient with Floating Elements */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0A1628] via-[#0F1F3D] to-[#0A1628] px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
        {/* Animated Background Pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-teal-900/20 via-transparent to-transparent"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#14b8a610_1px,transparent_1px),linear-gradient(to_bottom,#14b8a610_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>

        <div className="relative mx-auto max-w-7xl">
          <div className="text-center">
            {/* Floating Stats Cards - Glass Morphism */}
            <div className="mb-12 flex flex-wrap items-center justify-center gap-4">
              <div className="group backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl px-6 py-3 shadow-xl hover:shadow-2xl hover:bg-white/10 transition-all duration-300">
                <div className="flex items-center gap-3">
                  <TrendingUp className="h-5 w-5 text-teal-400" />
                  <div className="text-left">
                    <div className="text-2xl font-bold text-white">$15K-$35K</div>
                    <div className="text-xs text-gray-400">Recovered Revenue</div>
                  </div>
                </div>
              </div>

              <div className="group backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl px-6 py-3 shadow-xl hover:shadow-2xl hover:bg-white/10 transition-all duration-300">
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-teal-400" />
                  <div className="text-left">
                    <div className="text-2xl font-bold text-white">15-25 hrs</div>
                    <div className="text-xs text-gray-400">Time Saved/Week</div>
                  </div>
                </div>
              </div>

              <div className="group backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl px-6 py-3 shadow-xl hover:shadow-2xl hover:bg-white/10 transition-all duration-300">
                <div className="flex items-center gap-3">
                  <Zap className="h-5 w-5 text-teal-400" />
                  <div className="text-left">
                    <div className="text-2xl font-bold text-white">24/7</div>
                    <div className="text-xs text-gray-400">Always Available</div>
                  </div>
                </div>
              </div>
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
              Scale Your Business With AI—
              <span className="block mt-2 bg-gradient-to-r from-teal-400 to-teal-300 bg-clip-text text-transparent">
                Without Hiring
              </span>
            </h1>

            <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-gray-300 sm:text-xl">
              AI-powered receptionist + custom automation built specifically for your roofing, HVAC, or service business.
            </p>

            <p className="mx-auto mt-4 max-w-xl text-xl font-semibold text-white">
              Save 15-25 hours per week. Never miss another customer.
            </p>

            <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button
                href="https://calendly.com/jasonriello-corereceptionai/30min"
                size="lg"
                className="group relative bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white px-8 py-6 text-lg font-semibold rounded-xl shadow-2xl hover:shadow-teal-500/50 transition-all duration-300 hover:scale-105"
              >
                Book Free Strategy Call
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>

              <Button
                href="/services"
                size="lg"
                variant="outline"
                className="backdrop-blur-xl bg-white/5 border-2 border-white/20 text-white hover:bg-white/10 hover:border-white/30 px-8 py-6 text-lg font-semibold rounded-xl shadow-xl transition-all duration-300"
              >
                View Our Services
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Statement Section - Enhanced Visual Depth */}
      <section className="relative px-4 py-20 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-gray-50">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl mb-4">
              Your Business Is Losing Revenue Right Now
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Every missed call, delayed follow-up, and manual task is costing you money
            </p>
          </div>

          <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {/* Problem Card 1 - Enhanced with gradients and depth */}
            <div className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl border border-gray-100 transition-all duration-300 hover:-translate-y-1">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-500 to-red-600 rounded-t-2xl"></div>
              <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl mb-6 shadow-lg shadow-red-500/30 group-hover:shadow-xl group-hover:shadow-red-500/40 transition-all">
                <Phone className="h-8 w-8 text-white" />
              </div>
              <div className="space-y-3">
                <div className="text-5xl font-bold bg-gradient-to-r from-red-600 to-red-500 bg-clip-text text-transparent">
                  68%
                </div>
                <p className="text-xl font-semibold text-gray-900">
                  of calls go to voicemail
                </p>
                <div className="pt-4 border-t border-gray-100">
                  <p className="text-red-600 font-bold text-lg">
                    $15K-$35K lost revenue/year
                  </p>
                </div>
              </div>
            </div>

            {/* Problem Card 2 */}
            <div className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl border border-gray-100 transition-all duration-300 hover:-translate-y-1">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 to-orange-600 rounded-t-2xl"></div>
              <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl mb-6 shadow-lg shadow-orange-500/30 group-hover:shadow-xl group-hover:shadow-orange-500/40 transition-all">
                <Clock className="h-8 w-8 text-white" />
              </div>
              <div className="space-y-3">
                <div className="text-5xl font-bold bg-gradient-to-r from-orange-600 to-orange-500 bg-clip-text text-transparent">
                  15-25
                </div>
                <p className="text-xl font-semibold text-gray-900">
                  hours/week on admin tasks
                </p>
                <div className="pt-4 border-t border-gray-100">
                  <p className="text-orange-600 font-bold text-lg">
                    Time not spent growing business
                  </p>
                </div>
              </div>
            </div>

            {/* Problem Card 3 */}
            <div className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl border border-gray-100 transition-all duration-300 hover:-translate-y-1">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-t-2xl"></div>
              <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-2xl mb-6 shadow-lg shadow-yellow-500/30 group-hover:shadow-xl group-hover:shadow-yellow-500/40 transition-all">
                <Users className="h-8 w-8 text-white" />
              </div>
              <div className="space-y-3">
                <div className="text-5xl font-bold bg-gradient-to-r from-yellow-600 to-yellow-500 bg-clip-text text-transparent">
                  Lost
                </div>
                <p className="text-xl font-semibold text-gray-900">
                  Inconsistent follow-up
                </p>
                <div className="pt-4 border-t border-gray-100">
                  <p className="text-yellow-600 font-bold text-lg">
                    Customers go to competitors
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Cards Section - Premium Glass Morphism Design */}
      <section className="relative px-4 py-20 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl mb-4">
              Complete AI Operations Transformation
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              From simple call answering to full business automation—built specifically for your industry
            </p>
          </div>

          <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {/* Service Card 1 - Starter */}
            <div className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl border border-gray-200 transition-all duration-300 hover:-translate-y-1 overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-teal-400 to-teal-500"></div>

              <div className="mb-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">AI Receptionist</h3>
                <p className="text-gray-600">Perfect entry point for automation</p>
              </div>

              <ul className="space-y-4 mb-8">
                <li className="flex items-start">
                  <div className="flex-shrink-0 w-6 h-6 bg-teal-100 rounded-full flex items-center justify-center mt-0.5">
                    <Check className="h-4 w-4 text-teal-600" />
                  </div>
                  <span className="ml-3 text-gray-700">24/7 call answering with natural conversations</span>
                </li>
                <li className="flex items-start">
                  <div className="flex-shrink-0 w-6 h-6 bg-teal-100 rounded-full flex items-center justify-center mt-0.5">
                    <Check className="h-4 w-4 text-teal-600" />
                  </div>
                  <span className="ml-3 text-gray-700">Appointment scheduling & calendar sync</span>
                </li>
                <li className="flex items-start">
                  <div className="flex-shrink-0 w-6 h-6 bg-teal-100 rounded-full flex items-center justify-center mt-0.5">
                    <Check className="h-4 w-4 text-teal-600" />
                  </div>
                  <span className="ml-3 text-gray-700">Emergency call routing & escalation</span>
                </li>
              </ul>

              <div className="border-t border-gray-100 pt-6 mb-6">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-gray-900">$200</span>
                  <span className="text-gray-600">/month</span>
                </div>
                <p className="text-sm text-gray-500 mt-1">48-hour setup</p>
              </div>

              <Button href="/services/ai-receptionist" className="w-full bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white shadow-lg hover:shadow-xl transition-all group">
                Learn More
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>

            {/* Service Card 2 - Most Popular with enhanced styling */}
            <div className="group relative bg-gradient-to-br from-teal-50 to-white rounded-2xl p-8 shadow-xl hover:shadow-2xl border-2 border-teal-500 transition-all duration-300 hover:-translate-y-2 overflow-hidden">
              <div className="absolute top-0 right-0 bg-gradient-to-r from-teal-500 to-teal-600 text-white px-4 py-1.5 text-sm font-bold rounded-bl-xl shadow-lg">
                MOST POPULAR
              </div>

              <div className="mb-6 mt-2">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Lead Scoring</h3>
                <p className="text-gray-600">Focus on high-value opportunities</p>
              </div>

              <ul className="space-y-4 mb-8">
                <li className="flex items-start">
                  <div className="flex-shrink-0 w-6 h-6 bg-teal-500 rounded-full flex items-center justify-center mt-0.5">
                    <Check className="h-4 w-4 text-white" />
                  </div>
                  <span className="ml-3 text-gray-700">Automatic lead qualification</span>
                </li>
                <li className="flex items-start">
                  <div className="flex-shrink-0 w-6 h-6 bg-teal-500 rounded-full flex items-center justify-center mt-0.5">
                    <Check className="h-4 w-4 text-white" />
                  </div>
                  <span className="ml-3 text-gray-700">Smart routing to right team member</span>
                </li>
                <li className="flex items-start">
                  <div className="flex-shrink-0 w-6 h-6 bg-teal-500 rounded-full flex items-center justify-center mt-0.5">
                    <Check className="h-4 w-4 text-white" />
                  </div>
                  <span className="ml-3 text-gray-700">Automated nurture sequences</span>
                </li>
                <li className="flex items-start">
                  <div className="flex-shrink-0 w-6 h-6 bg-teal-500 rounded-full flex items-center justify-center mt-0.5">
                    <Check className="h-4 w-4 text-white" />
                  </div>
                  <span className="ml-3 text-gray-700">CRM integration</span>
                </li>
              </ul>

              <div className="border-t border-teal-200 pt-6 mb-6">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-gray-900">$500-$1,500</span>
                </div>
                <p className="text-sm text-gray-600 mt-1">One-time setup, 3-5 days</p>
              </div>

              <Button href="/services/lead-scoring" className="w-full bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 text-white shadow-xl hover:shadow-2xl transition-all group">
                See Examples
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>

            {/* Service Card 3 - Enterprise */}
            <div className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl border border-gray-200 transition-all duration-300 hover:-translate-y-1 overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-gray-700 to-gray-900"></div>

              <div className="mb-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Custom Automation</h3>
                <p className="text-gray-600">Build exactly what you need</p>
              </div>

              <ul className="space-y-4 mb-8">
                <li className="flex items-start">
                  <div className="flex-shrink-0 w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center mt-0.5">
                    <Check className="h-4 w-4 text-gray-700" />
                  </div>
                  <span className="ml-3 text-gray-700">Full system integration</span>
                </li>
                <li className="flex items-start">
                  <div className="flex-shrink-0 w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center mt-0.5">
                    <Check className="h-4 w-4 text-gray-700" />
                  </div>
                  <span className="ml-3 text-gray-700">Industry-specific workflows</span>
                </li>
                <li className="flex items-start">
                  <div className="flex-shrink-0 w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center mt-0.5">
                    <Check className="h-4 w-4 text-gray-700" />
                  </div>
                  <span className="ml-3 text-gray-700">Ongoing optimization</span>
                </li>
              </ul>

              <div className="border-t border-gray-100 pt-6 mb-6">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-gray-900">Custom</span>
                </div>
                <p className="text-sm text-gray-500 mt-1">Quote based on scope</p>
              </div>

              <Button href="/contact" className="w-full bg-gradient-to-r from-gray-800 to-gray-900 hover:from-gray-900 hover:to-black text-white shadow-lg hover:shadow-xl transition-all group">
                Book Consultation
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Why CoreReceptionAI - Founder Section with Premium Design */}
      <section className="relative px-4 py-20 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>

        <div className="relative mx-auto max-w-5xl">
          <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-12 shadow-2xl">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-white sm:text-4xl mb-4">
                Built by a Founder Who Gets It
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-teal-400 to-teal-600 mx-auto rounded-full"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-teal-400 to-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-teal-500/30">
                  <Shield className="h-8 w-8 text-white" />
                </div>
                <p className="text-lg text-gray-200 font-semibold">Every system personally built by Jason</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-teal-400 to-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-teal-500/30">
                  <Zap className="h-8 w-8 text-white" />
                </div>
                <p className="text-lg text-gray-200 font-semibold">No templates, no agencies, no guesswork</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-teal-400 to-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-teal-500/30">
                  <TrendingUp className="h-8 w-8 text-white" />
                </div>
                <p className="text-lg text-gray-200 font-semibold">Your business is unique—your AI should be too</p>
              </div>
            </div>

            <div className="text-center">
              <Button
                href="/about"
                size="lg"
                variant="outline"
                className="backdrop-blur-xl bg-white/10 border-2 border-white/20 text-white hover:bg-white/20 hover:border-white/30 px-8 py-6 text-lg font-semibold rounded-xl shadow-xl transition-all"
              >
                Meet Jason
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Honest Social Proof - Modern Stats Grid */}
      <section className="px-4 py-20 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            <div className="group relative bg-gradient-to-br from-teal-50 to-white rounded-2xl p-8 border-2 border-teal-100 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
              <div className="flex flex-col items-center text-center">
                <div className="text-5xl font-bold bg-gradient-to-r from-teal-600 to-teal-500 bg-clip-text text-transparent mb-3">
                  1-2 weeks
                </div>
                <p className="text-xl font-semibold text-gray-900">Fast Implementation</p>
                <p className="mt-2 text-sm text-gray-600">Most projects delivered quickly</p>
              </div>
            </div>

            <div className="group relative bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 border-2 border-blue-100 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
              <div className="flex flex-col items-center text-center">
                <div className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-blue-500 bg-clip-text text-transparent mb-3">
                  Direct
                </div>
                <p className="text-xl font-semibold text-gray-900">Founder Access</p>
                <p className="mt-2 text-sm text-gray-600">Work directly with Jason</p>
              </div>
            </div>

            <div className="group relative bg-gradient-to-br from-purple-50 to-white rounded-2xl p-8 border-2 border-purple-100 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
              <div className="flex flex-col items-center text-center">
                <div className="text-5xl font-bold bg-gradient-to-r from-purple-600 to-purple-500 bg-clip-text text-transparent mb-3">
                  Industry
                </div>
                <p className="text-xl font-semibold text-gray-900">Specific Solutions</p>
                <p className="mt-2 text-sm text-gray-600">Built for your business</p>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Founder-Led Consulting Section */}
      <section id="about" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Founder-Led Consulting</h2>
            <p className="text-gray-700 text-lg mb-6 text-center leading-relaxed">
              Work directly with Jason, not a sales team. Every strategy session,
              every implementation, every optimization call.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center text-gray-600">
              <span className="flex items-center gap-2">
                <span className="text-2xl">📧</span>
                <a href="mailto:jason@corereceptionai.com" className="hover:text-teal-600 transition-colors">
                  jason@corereceptionai.com
                </a>
              </span>
              <span className="flex items-center gap-2">
                <span className="text-2xl">⏱️</span>
                <span>Usually responds within 24 hours</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Technology Stack Section */}
      <section className="py-20 bg-gradient-to-b from-gray-900 to-gray-800 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold mb-12 text-center">Built On Enterprise Technology</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="text-5xl mb-3">🤖</div>
              <p className="font-semibold text-lg mb-1">Voice AI</p>
              <p className="text-sm text-gray-400">Vapi, Retell AI</p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-3">⚙️</div>
              <p className="font-semibold text-lg mb-1">Automation</p>
              <p className="text-sm text-gray-400">n8n, Make.com</p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-3">🔗</div>
              <p className="font-semibold text-lg mb-1">Integration</p>
              <p className="text-sm text-gray-400">Calendar, CRM</p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-3">☁️</div>
              <p className="font-semibold text-lg mb-1">Infrastructure</p>
              <p className="text-sm text-gray-400">Enterprise cloud</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Transparency Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto">
            <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">Typical Investment</h3>
            <div className="bg-gray-50 rounded-2xl p-8 border-2 border-gray-200 shadow-lg">
              <div className="space-y-6">
                <div className="flex justify-between items-center pb-4 border-b border-gray-200">
                  <span className="text-gray-700 font-medium">Website + AI Chat</span>
                  <span className="font-bold text-teal-600 text-lg">$1,000 - $3,000</span>
                </div>
                <div className="flex justify-between items-center pb-4 border-b border-gray-200">
                  <span className="text-gray-700 font-medium">AI Receptionist Setup</span>
                  <span className="font-bold text-teal-600 text-lg">$1,000 + $200/month</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-700 font-medium">Custom Automation</span>
                  <span className="font-bold text-teal-600 text-lg">$5,000 - $10,000</span>
                </div>
              </div>
              <p className="text-sm text-gray-500 mt-8 text-center italic">
                Every project starts with a free consultation to determine exact scope and pricing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA - Premium Dark Section with Glass Morphism */}
      <section className="relative px-4 py-24 sm:px-6 lg:px-8 bg-gradient-to-br from-[#0A1628] via-[#0F1F3D] to-[#0A1628] overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-teal-900/20 via-transparent to-transparent"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#14b8a608_1px,transparent_1px),linear-gradient(to_bottom,#14b8a608_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>

        <div className="relative mx-auto max-w-4xl">
          <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-12 shadow-2xl text-center">
            <h2 className="text-4xl font-bold text-white sm:text-5xl mb-6">
              Ready to Scale Without Hiring?
            </h2>
            <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
              Book a 30-minute strategy call to see exactly how AI can transform your operations
            </p>

            <Button
              href="https://calendly.com/jasonriello-corereceptionai/30min"
              size="lg"
              className="group relative bg-gradient-to-r from-teal-500 via-teal-600 to-teal-500 hover:from-teal-600 hover:via-teal-700 hover:to-teal-600 text-white px-12 py-7 text-xl font-bold rounded-xl shadow-2xl hover:shadow-teal-500/50 transition-all duration-300 hover:scale-105"
            >
              Book Your Free Call
              <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-2 transition-transform" />
            </Button>

            <p className="mt-8 text-sm text-gray-400">
              No sales pitch. Just a real conversation about your business.
            </p>
          </div>
        </div>
      </section>
    </div>
    </>
  );
}
