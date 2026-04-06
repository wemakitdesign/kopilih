// tailwind.config.ts
import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // ─── Brand Colors ───────────────────────────────
      colors: {
        espresso: {
          DEFAULT: '#1A0F0A',
          50:  '#FAF7F2',
          100: '#F0EAE0',
          200: '#E8D5C4',
          300: '#C9A882',
          400: '#A07850',
          500: '#6B3F1F',
          600: '#4A2910',
          700: '#2C1810',
          800: '#1A0F0A',
          900: '#0D0705',
        },
        latte: {
          DEFAULT: '#C9A882',
          light: '#E8D5C4',
          dark:  '#A07850',
        },
        cream: {
          DEFAULT: '#FAF7F2',
          dark:   '#F0EAE0',
        },
        sage: {
          DEFAULT: '#7A8C6E',
          light:  '#B8C9A8',
        },
      },

      // ─── Typography ─────────────────────────────────
      fontFamily: {
        display: ['Playfair Display', 'Georgia', 'serif'],
        sans:    ['DM Sans', 'system-ui', 'sans-serif'],
        mono:    ['JetBrains Mono', 'monospace'],
      },
      fontSize: {
        '2xs': ['10px', { lineHeight: '14px' }],
        xs:    ['12px', { lineHeight: '16px' }],
        sm:    ['13px', { lineHeight: '20px' }],
        base:  ['14px', { lineHeight: '22px' }],
        md:    ['15px', { lineHeight: '24px' }],
        lg:    ['17px', { lineHeight: '26px' }],
        xl:    ['20px', { lineHeight: '28px' }],
        '2xl': ['24px', { lineHeight: '32px' }],
        '3xl': ['30px', { lineHeight: '38px' }],
      },

      // ─── Spacing ─────────────────────────────────────
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '30': '7.5rem',
        'safe-bottom': 'env(safe-area-inset-bottom)',
      },

      // ─── Border Radius ───────────────────────────────
      borderRadius: {
        'xs':  '6px',
        'sm':  '10px',
        'md':  '14px',
        'lg':  '18px',
        'xl':  '22px',
        '2xl': '28px',
        'full': '9999px',
      },

      // ─── Box Shadow ──────────────────────────────────
      boxShadow: {
        'card':    '0 1px 3px rgba(26,15,10,0.06), 0 1px 2px rgba(26,15,10,0.04)',
        'card-hover': '0 4px 12px rgba(26,15,10,0.10)',
        'bottom-nav': '0 -1px 0 rgba(26,15,10,0.08)',
        'phone':   '0 0 0 10px #1A0F0A, 0 40px 80px rgba(0,0,0,0.4)',
      },

      // ─── Screens (mobile-first) ──────────────────────
      screens: {
        'xs': '390px',
        'sm': '640px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1280px',
      },

      // ─── Heights ─────────────────────────────────────
      height: {
        'card-hero':  '220px',
        'detail-hero':'260px',
        'bottom-nav': '72px',
        'status-bar': '48px',
      },

      // ─── Animations ──────────────────────────────────
      keyframes: {
        'fade-up': {
          '0%':   { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        'fade-up':  'fade-up 0.3s ease-out both',
        'fade-in':  'fade-in 0.2s ease-out both',
        'shimmer':  'shimmer 1.5s infinite linear',
      },
    },
  },
  plugins: [],
}

export default config
