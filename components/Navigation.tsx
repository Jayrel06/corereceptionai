'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const smoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, target: string) => {
    // Only smooth scroll if it's a hash link on the current page
    if (!target.startsWith('#')) return

    e.preventDefault()
    const element = document.querySelector(target)
    if (!element) return

    const navHeight = 80
    const elementTop = element.getBoundingClientRect().top + window.pageYOffset

    window.scrollTo({
      top: elementTop - navHeight,
      behavior: 'smooth'
    })
    setMobileOpen(false)
  }

  const navLinks = [
    { label: 'Home', href: '/', isPage: true },
    { label: 'Services', href: '/#services', isPage: false },
    { label: 'How It Works', href: '/#how-it-works', isPage: false },
    { label: 'ROI Calculator', href: '/#calculator', isPage: false },
    { label: 'FAQ', href: '/faq', isPage: true },
    { label: 'About', href: '/about', isPage: true },
    { label: 'Contact', href: '/contact', isPage: true },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-glass border-b border-slate-200 shadow-card'
          : 'bg-white/80 backdrop-blur-sm'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            href="/"
            className="text-xl font-semibold tracking-tight text-text-primary hover:text-primary transition-colors duration-200 cursor-pointer"
          >
            CoreReceptionAI
          </Link>

          {/* Desktop Full Navigation Menu */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) =>
              link.isPage ? (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-4 py-2 text-sm font-medium text-text-tertiary hover:text-text-primary hover:bg-bg-tertiary rounded-lg transition-all duration-200 hover:drop-shadow-sm"
                >
                  {link.label}
                </Link>
              ) : (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => smoothScroll(e, link.href)}
                  className="px-4 py-2 text-sm font-medium text-text-tertiary hover:text-text-primary hover:bg-bg-tertiary rounded-lg transition-all duration-200 hover:drop-shadow-sm"
                >
                  {link.label}
                </a>
              )
            )}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <a
              href="https://calendly.com/jasonriello-corereceptionai/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-2.5 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary-dark hover:-translate-y-0.5 transition-all duration-200 shadow-button hover:shadow-glow-sm"
            >
              Book Strategy Call
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 text-slate-600 hover:text-slate-900 transition-colors"
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {mobileOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Full Menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white/98 backdrop-blur-glass animate-slide-up">
          <div className="px-6 py-6 space-y-1 max-w-7xl mx-auto">
            {navLinks.map((link) =>
              link.isPage ? (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-4 py-3 text-sm font-medium text-text-tertiary hover:text-text-primary hover:bg-bg-tertiary rounded-lg transition-all duration-200 hover:drop-shadow-sm"
                >
                  {link.label}
                </Link>
              ) : (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => smoothScroll(e, link.href)}
                  className="block px-4 py-3 text-sm font-medium text-text-tertiary hover:text-text-primary hover:bg-bg-tertiary rounded-lg transition-all duration-200 hover:drop-shadow-sm"
                >
                  {link.label}
                </a>
              )
            )}
            <div className="pt-4">
              <a
                href="https://calendly.com/jasonriello-corereceptionai/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-full px-6 py-3 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary-dark transition-all duration-200 shadow-button"
              >
                Book Strategy Call
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
