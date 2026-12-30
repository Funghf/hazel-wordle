import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './hazel-wordle/src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-jost)', 'Jost', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#E6E8FF',
          100: '#CCD1FF',
          200: '#99A3FF',
          300: '#6675FF',
          400: '#3347FF',
          500: '#0019FF',
          600: '#0014CC',
          700: '#000F99',
          800: '#000A66',
          900: '#000533',
        },
        'brand-end': {
          500: '#0066FF',
          600: '#0052CC',
        },
      },
      boxShadow: {
        soft: '0 2px 8px rgba(0, 0, 0, 0.06)',
        'soft-md': '0 4px 12px rgba(0, 0, 0, 0.08)',
        'soft-lg': '0 8px 24px rgba(0, 0, 0, 0.1)',
        brand: '0 8px 32px rgba(0, 25, 255, 0.25)',
        'brand-lg': '0 12px 48px rgba(0, 25, 255, 0.35)',
      },
    },
  },
  plugins: [],
}
export default config
