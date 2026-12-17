import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        axiom: {
          bg: 'var(--color-bg)',
          surface: 'var(--color-surface)',
          'surface-hover': 'var(--color-surface-hover)',
          text: 'var(--color-text)',
          muted: 'var(--color-muted)',
          overlay: 'var(--color-overlay)',
        },
      },
      fontFamily: {
        sans: ['"Mona Sans"', '"Mona Sans Variable"', 'sans-serif'],
      },
      spacing: {
        'grid-gap': 'var(--space-grid-gap)',
        'nav-desktop': 'var(--nav-height-desktop)',
        'nav-mobile': 'var(--nav-height-mobile)',
        'sticky-offset': 'var(--sticky-offset)',
        'section-desktop': 'var(--space-section-top-desktop)',
        'section-mobile': 'var(--space-section-top-mobile)',
        'hero-top': 'var(--space-hero-top)',
      },
      maxWidth: {
        description: 'var(--max-w-description)',
        narrow: 'var(--max-w-narrow)',
        content: 'var(--max-w-content)',
        viewport: 'var(--max-w-viewport)',
      },
      borderRadius: {
        xs: 'var(--radius-xs)',
        'sm-card': 'var(--radius-sm)',
        pill: 'var(--radius-pill)',
      },
      boxShadow: {
        hotspot: 'var(--shadow-hotspot)',
      },
      zIndex: {
        'footer-curtain': '1',
        main: '2',
        navbar: '9',
      },
    },
  },
  plugins: [],
};

export default config;
