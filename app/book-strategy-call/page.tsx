'use client'

import { useEffect } from 'react'
import { Check } from 'lucide-react'

export default function BookStrategyCallPage() {
  useEffect(() => {
    const script = document.createElement('script')
    script.src = 'https://assets.calendly.com/assets/external/widget.js'
    script.async = true
    document.body.appendChild(script)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <section className="py-16 bg-navy-900">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full mb-6">
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
            <span className="text-sm font-medium text-white">Limited Availability</span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Book Your Free Strategy Call
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            30 minutes to see exactly how AI can transform your operations—no sales pitch, just honest solutions
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-start">

            {/* Left Column - What to Expect */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-navy-900 mb-6">
                  What to Expect on This Call
                </h2>

                <div className="space-y-4">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-gold-400 rounded-lg flex items-center justify-center">
                      <span className="text-navy-900 font-bold text-lg">1</span>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-navy-900 mb-2">
                        Understand Your Current Operations
                      </h3>
                      <p className="text-gray-600">
                        We'll discuss your current workflow, pain points, and where you're losing time or money
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-gold-400 rounded-lg flex items-center justify-center">
                      <span className="text-navy-900 font-bold text-lg">2</span>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-navy-900 mb-2">
                        Custom ROI Analysis
                      </h3>
                      <p className="text-gray-600">
                        I'll calculate exactly how much time and money you could save with automation
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-gold-400 rounded-lg flex items-center justify-center">
                      <span className="text-navy-900 font-bold text-lg">3</span>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-navy-900 mb-2">
                        See If We're a Good Fit
                      </h3>
                      <p className="text-gray-600">
                        No pressure—if AI operations aren't right for you right now, I'll tell you honestly
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Benefits Box */}
              <div className="p-6 bg-navy-900 rounded-xl">
                <h3 className="text-xl font-semibold text-white mb-4">
                  You'll Walk Away With:
                </h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-gold-400 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300">Clear understanding of what's possible with AI in your business</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-gold-400 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300">Estimated ROI and implementation timeline</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-gold-400 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300">Actionable next steps (whether you work with me or not)</span>
                  </div>
                </div>
              </div>

              {/* Reassurance */}
              <div className="p-6 bg-gray-50 rounded-xl border-2 border-gray-200">
                <p className="text-gray-700 italic">
                  "I'm not here to sell you something you don't need. If automation isn't the right fit for your business right now, I'll be the first to tell you."
                </p>
                <p className="text-sm text-gray-600 mt-2 font-medium">
                  — Jason Riello, Founder
                </p>
              </div>
            </div>

            {/* Right Column - Calendly Embed */}
            <div className="sticky top-24">
              <div className="bg-white rounded-xl shadow-xl border-2 border-gray-200 overflow-hidden">
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-navy-900 mb-4">
                    Choose Your Time
                  </h3>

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
