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
        danger: {
          DEFAULT: 'var(--plu-danger)',
          hover:   'var(--plu-danger-hover)',
          soft:    'var(--plu-danger-soft)',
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
        page: '80rem',
      },
    },
  },
  plugins: [],
} satisfies Config
