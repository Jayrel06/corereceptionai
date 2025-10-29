'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, ChevronDown } from 'lucide-react';

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);

  const serviceLinks = [
    { href: '/services/website-ai', label: 'Website + AI Assistant' },
    { href: '/services/ai-receptionist', label: 'AI Receptionist' },
    { href: '/services/lead-scoring', label: 'Lead Scoring & Routing' },
    { href: '/services/custom-automation', label: 'Custom Automation' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white border-b border-gray-200 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold" style={{ color: 'var(--navy-primary)' }}>
            CoreReceptionAI
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              className="text-base font-medium transition-colors hover:text-blue-600"
              style={{ color: 'var(--gray-dark)' }}
            >
              Home
            </Link>

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesDropdownOpen(true)}
              onMouseLeave={() => setServicesDropdownOpen(false)}
            >
              <button
                className="flex items-center gap-1 text-base font-medium transition-colors hover:text-blue-600"
                style={{ color: 'var(--gray-dark)' }}
              >
                Services
                <ChevronDown className="w-4 h-4" />
              </button>

              {/* Dropdown Menu */}
              {servicesDropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-xl border border-gray-200 py-2">
                  <Link
                    href="/services"
                    className="block px-4 py-2 text-sm font-medium transition-colors hover:bg-gray-50"
                    style={{ color: 'var(--navy-primary)' }}
                  >
                    All Services
                  </Link>
                  <div className="border-t border-gray-200 my-2"></div>
                  {serviceLinks.map((service) => (
                    <Link
                      key={service.href}
                      href={service.href}
                      className="block px-4 py-2 text-sm transition-colors hover:bg-gray-50"
                      style={{ color: 'var(--gray-dark)' }}
                    >
                      {service.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/about"
              className="text-base font-medium transition-colors hover:text-blue-600"
              style={{ color: 'var(--gray-dark)' }}
            >
              About
            </Link>

            <Link
              href="/faq"
              className="text-base font-medium transition-colors hover:text-blue-600"
              style={{ color: 'var(--gray-dark)' }}
            >
              FAQ
            </Link>

            {/* Contact Button */}
            <Link
              href="/contact"
              className="px-6 py-3 text-white font-semibold rounded-lg transition-all hover:shadow-lg"
              style={{
                backgroundColor: 'var(--blue-accent)',
                boxShadow: '0 2px 8px rgba(49, 130, 206, 0.25)'
              }}
            >
              Contact
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2"
            style={{ color: 'var(--navy-primary)' }}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <Link
              href="/"
              className="block py-2 text-base font-medium"
              style={{ color: 'var(--gray-dark)' }}
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </Link>

            {/* Mobile Services Section */}
            <div className="py-2">
              <Link
                href="/services"
                className="block text-base font-medium mb-2"
                style={{ color: 'var(--navy-primary)' }}
                onClick={() => setMobileMenuOpen(false)}
              >
                All Services
              </Link>
              <div className="pl-4 space-y-2">
                {serviceLinks.map((service) => (
                  <Link
                    key={service.href}
                    href={service.href}
                    className="block text-sm"
                    style={{ color: 'var(--gray-dark)' }}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {service.label}
                  </Link>
                ))}
              </div>
            </div>

            <Link
              href="/about"
              className="block py-2 text-base font-medium"
              style={{ color: 'var(--gray-dark)' }}
              onClick={() => setMobileMenuOpen(false)}
            >
              About
            </Link>

            <Link
              href="/faq"
              className="block py-2 text-base font-medium"
              style={{ color: 'var(--gray-dark)' }}
              onClick={() => setMobileMenuOpen(false)}
            >
              FAQ
            </Link>

            <Link
              href="/contact"
              className="block mt-4 px-6 py-3 text-white font-semibold rounded-lg text-center"
              style={{ backgroundColor: 'var(--blue-accent)' }}
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
