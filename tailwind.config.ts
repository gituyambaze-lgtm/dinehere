import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class', '[data-theme="dark"]'],
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          orange: '#F4511E',
          charcoal: '#181818',
          white: '#FFFFFF',
        },
        bg: 'var(--dh-bg)',
        surface: 'var(--dh-surface)',
        'surface-elevated': 'var(--dh-surface-elevated)',
        'surface-muted': 'var(--dh-surface-muted)',
        ink: 'var(--dh-text)',
        'ink-muted': 'var(--dh-text-muted)',
        border: 'var(--dh-border)',
        'border-strong': 'var(--dh-border-strong)',
        primary: 'var(--dh-primary)',
        'primary-hover': 'var(--dh-primary-hover)',
        'primary-ink': 'var(--dh-primary-ink)',
        'accent-text': 'var(--dh-accent-text)',
        'focus-ring': 'var(--dh-focus-ring)',
      },
      fontFamily: {
        heading: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      borderRadius: {
        compact: '6px',
        control: '8px',
        card: '12px',
        dialog: '16px',
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
      },
      maxWidth: {
        content: '1280px',
      },
      transitionDuration: {
        fast: '150ms',
        overlay: '240ms',
      },
    },
  },
  plugins: [],
};

export default config;
