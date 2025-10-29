'use client';

import { Calendar, Mail, Clock } from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

export default function ContactPage() {
  const handleBookCall = () => {
    if (typeof window !== 'undefined' && (window as any).Calendly) {
      (window as any).Calendly.initPopupWidget({ url: 'https://calendly.com/jasonriello-corereceptionai/30min' });
    }
  };

  return (
    <div className="min-h-screen pt-32 pb-20 px-6" style={{ backgroundColor: 'var(--gray-light)' }}>
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl font-bold mb-6 text-center" style={{ color: 'var(--navy-primary)' }}>
          Get in Touch
        </h1>
        <p className="text-xl text-center mb-12" style={{ color: 'var(--gray-dark)' }}>
          Ready to automate your operations? Let's talk about what you need.
        </p>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* Book a Call */}
          <Card variant="elevated" className="p-8">
            <div className="flex justify-center mb-6">
              <div
                className="p-4 rounded-2xl"
                style={{ backgroundColor: 'rgba(49, 130, 206, 0.1)' }}
              >
                <Calendar className="w-8 h-8" style={{ color: 'var(--blue-accent)' }} />
              </div>
            </div>
            <h2 className="text-2xl font-bold mb-4 text-center" style={{ color: 'var(--navy-primary)' }}>
              Book a Strategy Call
            </h2>
            <p className="mb-6 text-center" style={{ color: 'var(--gray-dark)' }}>
              30-minute call to discuss your business and identify the highest-impact automation.
            </p>
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3" style={{ color: 'var(--gray-dark)' }}>
                <Clock className="w-5 h-5" style={{ color: 'var(--blue-accent)' }} />
                <span>30 minutes</span>
              </div>
              <div className="flex items-center gap-3" style={{ color: 'var(--gray-dark)' }}>
                <span>✓</span>
                <span>No pressure, just a conversation</span>
              </div>
              <div className="flex items-center gap-3" style={{ color: 'var(--gray-dark)' }}>
                <span>✓</span>
                <span>Usually respond within 24 hours</span>
              </div>
            </div>
            <button
              onClick={handleBookCall}
              className="w-full px-6 py-3 text-white font-semibold rounded-lg transition-all hover:shadow-lg"
              style={{
                backgroundColor: 'var(--blue-accent)',
                boxShadow: '0 2px 8px rgba(49, 130, 206, 0.25)',
              }}
            >
              Book Free Call
            </button>
          </Card>

          {/* Email */}
          <Card variant="elevated" className="p-8">
            <div className="flex justify-center mb-6">
              <div
                className="p-4 rounded-2xl"
                style={{ backgroundColor: 'rgba(49, 130, 206, 0.1)' }}
              >
                <Mail className="w-8 h-8" style={{ color: 'var(--blue-accent)' }} />
              </div>
            </div>
            <h2 className="text-2xl font-bold mb-4 text-center" style={{ color: 'var(--navy-primary)' }}>
              Send an Email
            </h2>
            <p className="mb-6 text-center" style={{ color: 'var(--gray-dark)' }}>
              Prefer email? Send me a message and I will get back to you within a few hours.
            </p>
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3" style={{ color: 'var(--gray-dark)' }}>
                <Mail className="w-5 h-5" style={{ color: 'var(--blue-accent)' }} />
                <a
                  href="mailto:jason@corereceptionai.com"
                  className="hover:underline"
                  style={{ color: 'var(--blue-accent)' }}
                >
                  jason@corereceptionai.com
                </a>
              </div>
              <div className="flex items-center gap-3" style={{ color: 'var(--gray-dark)' }}>
                <span>✓</span>
                <span>Include a brief description of what you need</span>
              </div>
              <div className="flex items-center gap-3" style={{ color: 'var(--gray-dark)' }}>
                <span>✓</span>
                <span>I will respond within 2-4 hours</span>
              </div>
            </div>
            <a
              href="mailto:jason@corereceptionai.com?subject=Inquiry%20about%20CoreReceptionAI%20Services"
              className="w-full px-6 py-3 text-white font-semibold rounded-lg transition-all hover:shadow-lg block text-center"
              style={{
                backgroundColor: 'var(--blue-accent)',
                boxShadow: '0 2px 8px rgba(49, 130, 206, 0.25)',
              }}
            >
              Send Email
            </a>
          </Card>
        </div>

        {/* Response Time Guarantee */}
        <Card variant="bordered" className="p-8 text-center">
          <h3 className="text-2xl font-bold mb-4" style={{ color: 'var(--navy-primary)' }}>
            Fast Response Guarantee
          </h3>
          <p className="text-lg" style={{ color: 'var(--gray-dark)' }}>
            I personally respond to every inquiry. You will hear back from me—not an assistant, not an automated system—within 2-4 hours during business hours (Monday-Friday, 9am-6pm EST).
          </p>
        </Card>
      </div>
    </div>
  );
}
