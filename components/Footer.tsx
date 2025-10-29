'use client';

import Link from 'next/link';
import { Mail, Clock, Shield } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="py-16 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Main Grid */}
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Column 1: Company */}
          <div className="space-y-4">
            <Link href="/" className="text-xl font-bold block text-white hover:text-blue-400 transition-colors">
              CoreReceptionAI
            </Link>
            <p className="text-sm text-slate-400">
              AI Operations Consulting for Service Businesses
            </p>
            <div className="space-y-2">
              <a
                href="mailto:jason@corereceptionai.com"
                className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>jason@corereceptionai.com</span>
              </a>
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <Clock className="w-4 h-4" />
                <span>Usually respond within 24 hours</span>
              </div>
            </div>
          </div>

          {/* Column 2: Services */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-white">Services</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/services"
                  className="text-sm text-slate-400 hover:text-white transition-colors"
                >
                  All Services
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-sm text-slate-400 hover:text-white transition-colors"
                >
                  AI Receptionist
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-sm text-slate-400 hover:text-white transition-colors"
                >
                  Lead Scoring & Routing
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-sm text-slate-400 hover:text-white transition-colors"
                >
                  Custom Automation
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Company */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-white">Company</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/about"
                  className="text-sm text-slate-400 hover:text-white transition-colors"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/faq"
                  className="text-sm text-slate-400 hover:text-white transition-colors"
                >
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-sm text-slate-400 hover:text-white transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Capacity & Proof */}
          <div className="space-y-4">
            <div>
              <span className="inline-block px-4 py-2 rounded-full text-sm font-semibold border bg-amber-900/20 text-amber-400 border-amber-700/30">
                Limited Availability
              </span>
            </div>
            <p className="text-sm italic text-slate-400">
              This Site Built by CoreReceptionAI
            </p>
            <div className="flex items-center gap-2 text-sm text-slate-400">
              <Clock className="w-4 h-4" />
              <span>Your website in 1-2 weeks</span>
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="pt-8 border-t border-slate-800 text-center space-y-2">
          <p className="text-sm text-slate-400">
            © 2024 CoreReceptionAI. Built by Jason.
          </p>
          <div className="flex items-center justify-center gap-2 text-xs text-slate-400">
            <Shield className="w-3 h-3" />
            <span>All systems backed by founder guarantee</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
