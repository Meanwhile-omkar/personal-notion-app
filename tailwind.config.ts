import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#08080f',
        'glass-bg': 'rgba(255, 255, 255, 0.04)',
        'glass-border': 'rgba(255, 255, 255, 0.08)',
        'text-primary': '#e8e6e0',
        'text-secondary': '#6b6875',
        'accent-amber': '#c9a84c',
        'accent-violet': '#8b5cf6',
        'status-raw': '#4a4a54',
        'status-developed': '#c9a84c',
        'status-ready': '#4ade80',
        'status-posted': '#6b6875',
        'orb-indigo': '#1a0a3e',
        'orb-amber': '#2a1500',
        'orb-violet': '#120820',
      },
      fontFamily: {
        serif: ['var(--font-instrument-serif)', 'serif'],
        sans: ['var(--font-dm-sans)', 'sans-serif'],
      },
      borderRadius: {
        card: '12px',
        input: '8px',
        pill: '99px',
      },
      backdropBlur: {
        glass: '20px',
      },
    },
  },
  plugins: [],
}
export default config
