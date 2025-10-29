'use client';

import { Calendar, Mail, Clock, Check } from 'lucide-react';

export default function ContactPage() {
  const handleBookCall = () => {
    if (typeof window !== 'undefined' && (window as any).Calendly) {
      (window as any).Calendly.initPopupWidget({ url: 'https://calendly.com/jasonriello-corereceptionai/30min' });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section - Navy Stripe */}
      <section className="py-16" style={{ backgroundColor: '#0f172a' }}>
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="inline-block mb-4">
            <span className="text-sm font-medium tracking-wider uppercase" style={{ color: '#D4AF37' }}>
              Contact
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Let's Build Your AI System
          </h1>
          <p className="text-xl text-gray-300">
            Book a free 30-minute strategy call to see how AI can transform your operations
          </p>
        </div>
      </section>

      {/* Contact Options */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {/* Book a Call */}
            <div className="bg-white rounded-xl p-8 border-2 border-slate-200 hover:border-[#D4AF37] hover:shadow-lg transition-all duration-300">
              <div className="flex justify-center mb-6">
                <div
                  className="p-4 rounded-2xl"
                  style={{ backgroundColor: 'rgba(212, 175, 55, 0.1)' }}
                >
                  <Calendar className="w-8 h-8" style={{ color: '#D4AF37' }} />
                </div>
              </div>
              <h2 className="text-2xl font-bold mb-4 text-center" style={{ color: '#0f172a' }}>
                Book a Strategy Call
              </h2>
              <p className="text-gray-600 mb-6 text-center">
                30-minute call to discuss your business and identify the highest-impact automation.
              </p>
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3 text-gray-700">
                  <Check className="w-5 h-5 text-green-500" />
                  <span>30 minutes, completely free</span>
                </div>
                <div className="flex items-center gap-3 text-gray-700">
                  <Check className="w-5 h-5 text-green-500" />
                  <span>No pressure, just a conversation</span>
                </div>
                <div className="flex items-center gap-3 text-gray-700">
                  <Check className="w-5 h-5 text-green-500" />
                  <span>Custom ROI analysis included</span>
                </div>
              </div>
              <button
                onClick={handleBookCall}
                className="w-full px-6 py-3 font-semibold rounded-lg transition-all hover:shadow-lg"
                style={{
                  backgroundColor: '#D4AF37',
                  color: '#0f172a',
                }}
              >
                Book Free Call
              </button>
            </div>

            {/* Email */}
            <div className="bg-white rounded-xl p-8 border-2 border-slate-200 hover:border-[#D4AF37] hover:shadow-lg transition-all duration-300">
              <div className="flex justify-center mb-6">
                <div
                  className="p-4 rounded-2xl"
                  style={{ backgroundColor: 'rgba(212, 175, 55, 0.1)' }}
                >
                  <Mail className="w-8 h-8" style={{ color: '#D4AF37' }} />
                </div>
              </div>
              <h2 className="text-2xl font-bold mb-4 text-center" style={{ color: '#0f172a' }}>
                Send an Email
              </h2>
              <p className="text-gray-600 mb-6 text-center">
                Prefer email? Send me a message and I'll get back to you within a few hours.
              </p>
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3 text-gray-700">
                  <Mail className="w-5 h-5" style={{ color: '#D4AF37' }} />
                  <a
                    href="mailto:jason@corereceptionai.com"
                    className="hover:underline"
                    style={{ color: '#14B8A6' }}
                  >
                    jason@corereceptionai.com
                  </a>
                </div>
                <div className="flex items-center gap-3 text-gray-700">
                  <Check className="w-5 h-5 text-green-500" />
                  <span>Response within 2-4 hours</span>
                </div>
                <div className="flex items-center gap-3 text-gray-700">
                  <Check className="w-5 h-5 text-green-500" />
                  <span>Direct access to me (not an assistant)</span>
                </div>
              </div>
              <a
                href="mailto:jason@corereceptionai.com?subject=Inquiry%20about%20CoreReceptionAI%20Services"
                className="w-full px-6 py-3 font-semibold rounded-lg transition-all hover:shadow-lg block text-center"
                style={{
                  backgroundColor: '#D4AF37',
                  color: '#0f172a',
                }}
              >
                Send Email
              </a>
            </div>
          </div>

          {/* Response Time Guarantee */}
          <div className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-8 border-2 border-[#D4AF37] text-center">
            <h3 className="text-2xl font-bold mb-4" style={{ color: '#0f172a' }}>
              Fast Response Guarantee
            </h3>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
              I personally respond to every inquiry. You'll hear back from me—not an assistant, not an automated system—within 2-4 hours during business hours (Monday-Friday, 9am-6pm EST).
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
