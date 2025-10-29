/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // Professional Color System - Foundation-First Design System
      colors: {
        // Primary Blue (use sparingly - CTAs and accents only)
        primary: {
          DEFAULT: '#2563eb',      // blue-600
          dark: '#1e40af',         // blue-700 - hover states
          light: '#3b82f6',        // blue-500 - backgrounds
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
        },
        // Backgrounds (prefer white, use slate sparingly)
        bg: {
          primary: '#ffffff',
          secondary: '#f8fafc',    // slate-50
          tertiary: '#f1f5f9',     // slate-100
        },
        // Text hierarchy
        text: {
          primary: '#0f172a',      // slate-900 - headings
          secondary: '#334155',    // slate-700 - body
          tertiary: '#64748b',     // slate-500 - captions
        },
        // Semantic colors
        success: {
          DEFAULT: '#10b981',      // green-500
          light: '#d1fae5',        // green-100
          dark: '#065f46',         // green-800
        },
        warning: {
          DEFAULT: '#f59e0b',      // amber-500
          light: '#fef3c7',        // amber-100
        },
        error: {
          DEFAULT: '#ef4444',      // red-500
          light: '#fee2e2',        // red-100
        },
      },
      // Typography scale - clean hierarchy
      fontSize: {
        // Display & Hero
        'display': ['60px', { lineHeight: '1.1', fontWeight: '700', letterSpacing: '-0.02em' }],
        'hero-mobile': ['40px', { lineHeight: '1.2', fontWeight: '700', letterSpacing: '-0.01em' }],

        // Headings
        'h1': ['48px', { lineHeight: '1.2', fontWeight: '700' }],
        'h2': ['36px', { lineHeight: '1.3', fontWeight: '700' }],
        'h3': ['28px', { lineHeight: '1.4', fontWeight: '600' }],
        'h4': ['24px', { lineHeight: '1.4', fontWeight: '600' }],

        // Body
        'body-lg': ['20px', { lineHeight: '1.6', fontWeight: '400' }],
        'body': ['16px', { lineHeight: '1.6', fontWeight: '400' }],
        'body-sm': ['14px', { lineHeight: '1.5', fontWeight: '400' }],
      },
      // Spacing - 8px grid system
      spacing: {
        '18': '4.5rem',   // 72px
        '22': '5.5rem',   // 88px
        '26': '6.5rem',   // 104px
        '30': '7.5rem',   // 120px
      },
      // Max widths for content containers
      maxWidth: {
        'content': '75ch',        // Max line length for readability
        'container': '1280px',    // 7xl - main content
        'narrow': '1024px',       // 5xl - text-heavy sections
      },
      // Border radius - consistent values
      borderRadius: {
        'DEFAULT': '8px',
        'lg': '12px',
        'xl': '16px',
        '2xl': '20px',
      },
      // Box shadows - subtle, professional with glass morphism support
      boxShadow: {
        'card': '0 1px 3px 0 rgb(0 0 0 / 0.1)',
        'card-hover': '0 4px 12px 0 rgb(0 0 0 / 0.1)',
        'button': '0 1px 2px 0 rgb(0 0 0 / 0.05)',
        'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.15)',
        'glow': '0 0 20px rgba(37, 99, 235, 0.3)',
        'glow-sm': '0 0 10px rgba(37, 99, 235, 0.2)',
      },
      // Backdrop blur for glass morphism
      backdropBlur: {
        'xs': '2px',
        'glass': '12px',
      },
      // Animation keyframes
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 10px rgba(37, 99, 235, 0.2)' },
          '50%': { boxShadow: '0 0 20px rgba(37, 99, 235, 0.4)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.5s ease-out',
        'slide-up': 'slide-up 0.6s ease-out',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
