'use client';

import Link from 'next/link';
import { Mail, Clock, Shield } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="py-16" style={{ backgroundColor: 'var(--navy-primary)', color: 'white' }}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Main Grid */}
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Column 1: Company */}
          <div className="space-y-4">
            <Link href="/" className="text-xl font-bold block">
              CoreReceptionAI
            </Link>
            <p className="text-sm" style={{ color: 'var(--gray-medium)' }}>
              AI Operations Consulting for Service Businesses
            </p>
            <div className="space-y-2">
              <a
                href="mailto:jason@corereceptionai.com"
                className="flex items-center gap-2 text-sm hover:opacity-80 transition-opacity"
                style={{ color: 'var(--gray-medium)' }}
              >
                <Mail className="w-4 h-4" />
                <span>jason@corereceptionai.com</span>
              </a>
              <div className="flex items-center gap-2 text-sm" style={{ color: 'var(--gray-medium)' }}>
                <Clock className="w-4 h-4" />
                <span>Usually respond within 24 hours</span>
              </div>
            </div>
          </div>

          {/* Column 2: Services */}
          <div>
            <h3 className="font-bold text-lg mb-4">Services</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/services/website-ai"
                  className="text-sm hover:opacity-80 transition-opacity"
                  style={{ color: 'var(--gray-medium)' }}
                >
                  Website + AI Assistant
                </Link>
              </li>
              <li>
                <Link
                  href="/services/ai-receptionist"
                  className="text-sm hover:opacity-80 transition-opacity"
                  style={{ color: 'var(--gray-medium)' }}
                >
                  AI Receptionist
                </Link>
              </li>
              <li>
                <Link
                  href="/services/lead-scoring"
                  className="text-sm hover:opacity-80 transition-opacity"
                  style={{ color: 'var(--gray-medium)' }}
                >
                  Lead Scoring & Routing
                </Link>
              </li>
              <li>
                <Link
                  href="/services/custom-automation"
                  className="text-sm hover:opacity-80 transition-opacity"
                  style={{ color: 'var(--gray-medium)' }}
                >
                  Custom Automation
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Company */}
          <div>
            <h3 className="font-bold text-lg mb-4">Company</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/about"
                  className="text-sm hover:opacity-80 transition-opacity"
                  style={{ color: 'var(--gray-medium)' }}
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/faq"
                  className="text-sm hover:opacity-80 transition-opacity"
                  style={{ color: 'var(--gray-medium)' }}
                >
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-sm hover:opacity-80 transition-opacity"
                  style={{ color: 'var(--gray-medium)' }}
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Capacity & Proof */}
          <div className="space-y-4">
            <div>
              <span
                className="inline-block px-4 py-2 rounded-full text-sm font-semibold border"
                style={{
                  backgroundColor: 'rgba(217, 119, 6, 0.2)',
                  color: '#fbbf24',
                  borderColor: 'rgba(217, 119, 6, 0.3)',
                }}
              >
                Limited Availability - Schedule Your Consultation
              </span>
            </div>
            <p className="text-sm italic" style={{ color: 'var(--gray-medium)' }}>
              This Site Built by CoreReceptionAI
            </p>
            <div className="flex items-center gap-2 text-sm" style={{ color: 'var(--gray-medium)' }}>
              <Clock className="w-4 h-4" />
              <span>Your website in 1-2 weeks</span>
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="pt-8 border-t text-center space-y-2" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
          <p className="text-sm" style={{ color: 'var(--gray-medium)' }}>
            © 2024 CoreReceptionAI. Built by Jason.
          </p>
          <div className="flex items-center justify-center gap-2 text-xs" style={{ color: 'var(--gray-medium)' }}>
            <Shield className="w-3 h-3" />
            <span>All systems backed by founder guarantee</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
