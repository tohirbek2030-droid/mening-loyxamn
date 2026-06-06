import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#6C63FF',
          light: '#8B85FF',
          bg: '#F0EFFF',
          dark: '#5A52D5',
        },
        accent: {
          orange: '#FF7043',
          'orange-light': '#FFB399',
          cyan: '#26C6DA',
          yellow: '#FFA726',
          green: '#66BB6A',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          dark: '#1E1E2E',
        },
        bg: {
          DEFAULT: '#F0F2F8',
          dark: '#13131F',
        },
        border: {
          DEFAULT: '#E8EAF2',
          dark: '#2A2A3E',
        },
        text: {
          dark: '#1A1A2E',
          medium: '#4A4E69',
          muted: '#8A8FA8',
          'on-dark': '#E8E8F5',
          'muted-dark': '#6B6B8A',
        },
      },
      fontFamily: {
        sans: ['var(--font-dm-sans)', 'DM Sans', 'sans-serif'],
        display: ['var(--font-dm-serif)', 'DM Serif Display', 'serif'],
      },
      borderRadius: {
        '2xl': '16px',
        '3xl': '20px',
        '4xl': '24px',
      },
      boxShadow: {
        card: '0 2px 16px rgba(0, 0, 0, 0.06)',
        'card-dark': '0 2px 16px rgba(0, 0, 0, 0.3)',
        primary: '0 4px 24px rgba(108, 99, 255, 0.25)',
      },
      animation: {
        'fade-in': 'fadeIn 0.4s ease forwards',
        'slide-up': 'slideUp 0.4s ease forwards',
        'scale-in': 'scaleIn 0.3s ease forwards',
      },
      keyframes: {
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          from: { opacity: '0', transform: 'scale(0.95)' },
          to: { opacity: '1', transform: 'scale(1)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
