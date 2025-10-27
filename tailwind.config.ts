import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-jetbrains-mono)', 'monospace'],
      },
      colors: {
        // Use Tailwind's built-in colors instead of custom
        primary: {
          DEFAULT: '#0f172a', // slate-900
          dark: '#020617',     // slate-950
          light: '#1e293b',    // slate-800
        },
      },
    },
  },
  plugins: [],
}

export default config
