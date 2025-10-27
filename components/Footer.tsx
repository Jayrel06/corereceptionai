'use client';

import { Zap, Mail, Clock, Shield } from 'lucide-react';

interface FooterProps {
  onBookCall: () => void;
}

export default function Footer({ onBookCall }: FooterProps) {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-navy text-white py-16">
      <div className="max-w-container mx-auto px-6">
        {/* Main Grid */}
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Column 1: Company */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <Zap className="w-6 h-6 text-teal" aria-hidden="true" />
              <span className="text-xl font-bold">CoreReceptionAI</span>
            </div>
            <p className="text-slate-400 text-sm">AI Operations Consulting for Service Businesses</p>
            <div className="space-y-2">
              <a
                href="mailto:jason@corereceptionai.com"
                className="flex items-center gap-2 text-slate-300 hover:text-teal transition-colors"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>jason@corereceptionai.com</span>
              </a>
              <div className="flex items-center gap-2 text-slate-400 text-sm">
                <Clock className="w-4 h-4" aria-hidden="true" />
                <span>Usually respond within 2 hours</span>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <button
                  onClick={() => scrollToSection('services')}
                  className="text-slate-300 hover:text-teal transition-colors"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('calculator')}
                  className="text-slate-300 hover:text-teal transition-colors"
                >
                  ROI Calculator
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('how-it-works')}
                  className="text-slate-300 hover:text-teal transition-colors"
                >
                  How It Works
                </button>
              </li>
              <li>
                <button
                  onClick={onBookCall}
                  className="text-slate-300 hover:text-teal transition-colors"
                >
                  Book Demo
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('problem')}
                  className="text-slate-300 hover:text-teal transition-colors"
                >
                  FAQ
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Capacity & Proof */}
          <div className="space-y-4">
            <div>
              <span className="inline-block px-4 py-2 rounded-full bg-amber-600/20 text-amber-400 text-sm font-semibold border border-amber-600/30">
                Taking 3 New Clients This Month
              </span>
            </div>
            <p className="text-slate-400 text-sm italic">This Site Built by CoreReceptionAI</p>
            <div className="flex items-center gap-2 text-slate-400 text-sm">
              <Clock className="w-4 h-4" aria-hidden="true" />
              <span>Your website in 1-2 weeks</span>
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="pt-8 border-t border-slate-700 text-center space-y-2">
          <p className="text-slate-500 text-sm">© 2024 CoreReceptionAI. Built by Jason.</p>
          <div className="flex items-center justify-center gap-2 text-slate-500 text-xs">
            <Shield className="w-3 h-3" aria-hidden="true" />
            <span>All systems backed by founder guarantee</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
