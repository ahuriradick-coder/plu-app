import type { Config } from 'tailwindcss'

export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg:            'var(--plu-bg)',
        surface:       'var(--plu-surface)',
        'surface-alt': 'var(--plu-surface-alt)',
        border:        'var(--plu-border)',
        text:          'var(--plu-text)',
        muted:         'var(--plu-text-muted)',
        subtle:        'var(--plu-text-subtle)',
        accent: {
          DEFAULT: 'var(--plu-accent)',
          hover:   'var(--plu-accent-hover)',
          soft:    'var(--plu-accent-soft)',
        },
        success: 'var(--plu-success)',
        warning: 'var(--plu-warning)',
        error:   'var(--plu-error)',
        info:    'var(--plu-info)',
        brand: {
          yellow: 'var(--plu-yellow)',
          black:  'var(--plu-black)',
        },
      },
      borderRadius: {
        card:    '0.875rem',
        control: '0.5rem',
      },
      maxWidth: {
        page:  '80rem',
        prose: '65ch',
      },
      keyframes: {
        fadeIn:   { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        slideUp:  { '0%': { opacity: '0', transform: 'translateY(12px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        scaleIn:  { '0%': { opacity: '0', transform: 'scale(0.96)' }, '100%': { opacity: '1', transform: 'scale(1)' } },
      },
      animation: {
        'fade-in':  'fadeIn 300ms ease-out both',
        'slide-up': 'slideUp 400ms cubic-bezier(0.16, 1, 0.3, 1) both',
        'scale-in': 'scaleIn 250ms cubic-bezier(0.16, 1, 0.3, 1) both',
      },
    },
  },
  plugins: [],
} satisfies Config
