/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0f172a',
          light: '#1e293b',
          dark: '#020617',
        },
        teal: {
          DEFAULT: '#06b6d4',
          bright: '#06b6d4',
          dark: '#0891b2',
        },
      },
      maxWidth: {
        'container': '1280px',
      },
      fontSize: {
        'hero': ['4rem', { lineHeight: '1.1' }],
      },
    },
  },
  plugins: [],
}
