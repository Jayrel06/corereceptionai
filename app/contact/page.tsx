'use client'

import { useEffect } from 'react'
import { Calendar, Mail, Clock, Check } from 'lucide-react'

export default function ContactPage() {
  useEffect(() => {
    const script = document.createElement('script')
    script.src = 'https://assets.calendly.com/assets/external/widget.js'
    script.async = true
    document.body.appendChild(script)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <section className="py-16" style={{ backgroundColor: '#0f172a' }}>
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full mb-6">
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
            <span className="text-sm font-medium text-white">Fast Response Guaranteed</span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Let's Build Your AI System
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Book a free 30-minute strategy call to see how AI can transform your operations
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-start">

            {/* Left Column - Contact Options */}
            <div className="space-y-8">

              {/* Email Card */}
              <div className="bg-white rounded-xl p-8 border-2 border-gray-200 hover:shadow-xl transition-all duration-300" style={{ borderColor: '#e5e7eb' }}>
                <div className="flex items-start gap-4 mb-6">
                  <div className="flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#fbbf24' }}>
                    <Mail className="w-6 h-6" style={{ color: '#0f172a' }} />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold mb-2" style={{ color: '#0f172a' }}>
                      Send an Email
                    </h2>
                    <p className="text-gray-600">
                      Prefer email? Send me a message and I'll get back to you within a few hours.
                    </p>
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 flex-shrink-0" style={{ color: '#fbbf24' }} />
                    <a
                      href="mailto:jason@corereceptionai.com"
                      className="hover:opacity-80 transition-colors font-medium"
                      style={{ color: '#0f172a' }}
                    >
                      jason@corereceptionai.com
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">Response within 2-4 hours</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">Direct access to me (not an assistant)</span>
                  </div>
                </div>

                <a
                  href="mailto:jason@corereceptionai.com?subject=Inquiry%20about%20CoreReceptionAI%20Services"
                  className="block w-full px-6 py-3 font-semibold rounded-lg transition-all hover:shadow-lg text-center hover:opacity-90"
                  style={{ backgroundColor: '#fbbf24', color: '#0f172a' }}
                >
                  Send Email
                </a>
              </div>

              {/* Why Book a Call */}
              <div className="p-6 rounded-xl" style={{ backgroundColor: '#0f172a' }}>
                <h3 className="text-xl font-semibold text-white mb-4">
                  What to Expect on the Call:
                </h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: '#fbbf24' }} />
                    <span className="text-gray-300">30 minutes of focused discussion about your business</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: '#fbbf24' }} />
                    <span className="text-gray-300">Custom ROI analysis for your specific situation</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: '#fbbf24' }} />
                    <span className="text-gray-300">No pressure—honest assessment of whether AI is right for you</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: '#fbbf24' }} />
                    <span className="text-gray-300">Actionable next steps you can take immediately</span>
                  </div>
                </div>
              </div>

              {/* Response Guarantee */}
              <div className="p-6 bg-gray-50 rounded-xl border-2 border-gray-200">
                <div className="flex items-start gap-3 mb-3">
                  <Clock className="w-6 h-6 flex-shrink-0" style={{ color: '#fbbf24' }} />
                  <h3 className="text-xl font-semibold" style={{ color: '#0f172a' }}>
                    Fast Response Guarantee
                  </h3>
                </div>
                <p className="text-gray-700">
                  I personally respond to every inquiry. You'll hear back from me—not an assistant, not an automated system—within 2-4 hours during business hours (Monday-Friday, 9am-6pm EST).
                </p>
              </div>

            </div>

            {/* Right Column - Calendly Embed */}
            <div className="sticky top-24">
              <div className="bg-white rounded-xl shadow-xl border-2 border-gray-200 overflow-hidden">
                <div className="p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#fbbf24' }}>
                      <Calendar className="w-6 h-6" style={{ color: '#0f172a' }} />
                    </div>
                    <h2 className="text-2xl font-bold" style={{ color: '#0f172a' }}>
                      Book Your Free Call
                    </h2>
                  </div>

                  <p className="text-gray-600 mb-6">
                    Choose a time that works best for you. All slots are in your local timezone.
                  </p>

                  {/* Calendly inline widget */}
                  <div
                    className="calendly-inline-widget"
                    data-url="https://calendly.com/jasonriello-corereceptionai/30min"
                    style={{ minWidth: '320px', height: '700px' }}
                  />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  )
}
