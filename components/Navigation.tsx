'use client';

import { useState } from 'react';
import { Zap, Menu, X, Calendar } from 'lucide-react';

interface NavigationProps {
  onBookCall: () => void;
}

export default function Navigation({ onBookCall }: NavigationProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  const navLinks = [
    { label: 'Services', href: 'services' },
    { label: 'Calculator', href: 'calculator' },
    { label: 'How It Works', href: 'how-it-works' },
    { label: 'Book Demo', href: 'book-demo', onClick: onBookCall },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => scrollToSection('hero')}
            className="flex items-center gap-2 text-navy font-semibold text-xl hover:text-teal transition-colors"
            aria-label="CoreReceptionAI Home"
          >
            <Zap className="w-6 h-6 text-teal" aria-hidden="true" />
            <span>CoreReceptionAI</span>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {/* Nav Links */}
            <div className="flex items-center gap-6">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => {
                    if (link.onClick) {
                      link.onClick();
                    } else {
                      scrollToSection(link.href);
                    }
                  }}
                  className="text-slate-600 hover:text-navy font-medium transition-colors"
                >
                  {link.label}
                </button>
              ))}
            </div>

            {/* Badge */}
            <div className="animate-pulse-subtle">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-amber-100 text-navy text-sm font-medium">
                Taking 3 New Clients This Month
              </span>
            </div>

            {/* CTA Button */}
            <button
              onClick={onBookCall}
              className="flex items-center gap-2 px-6 py-3 bg-teal-bright text-white rounded-lg font-semibold hover:bg-teal-dark transition-all shadow-md hover:shadow-lg"
              aria-label="Book Strategy Call"
            >
              <Calendar className="w-5 h-5" aria-hidden="true" />
              <span>Book Strategy Call</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-navy hover:text-teal transition-colors"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" aria-hidden="true" />
            ) : (
              <Menu className="w-6 h-6" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-slate-200 pt-4">
            <div className="flex flex-col gap-4">
              {/* Mobile Nav Links */}
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => {
                    if (link.onClick) {
                      link.onClick();
                    } else {
                      scrollToSection(link.href);
                    }
                  }}
                  className="text-left text-slate-600 hover:text-navy font-medium py-2 transition-colors"
                >
                  {link.label}
                </button>
              ))}

              {/* Mobile Badge */}
              <div className="mt-2">
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-amber-100 text-navy text-sm font-medium">
                  Taking 3 New Clients This Month
                </span>
              </div>

              {/* Mobile CTA Button */}
              <button
                onClick={onBookCall}
                className="flex items-center justify-center gap-2 px-6 py-3 bg-teal-bright text-white rounded-lg font-semibold hover:bg-teal-dark transition-all shadow-md w-full mt-2"
                aria-label="Book Strategy Call"
              >
                <Calendar className="w-5 h-5" aria-hidden="true" />
                <span>Book Strategy Call</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
