import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: 'var(--bg-paper)',
        'paper-alt': 'var(--bg-paper-alt)',
        card: 'var(--bg-card)',
        ink: 'var(--ink)',
        'ink-soft': 'var(--ink-soft)',
        'ink-muted': 'var(--ink-muted)',
        'pink-soft': 'var(--pink-soft)',
        pink: 'var(--pink)',
        'pink-strong': 'var(--pink-strong)',
        'pink-deep': 'var(--pink-deep)',
        border: 'var(--border)',
        'border-strong': 'var(--border-strong)',
        bg: {
          paper: 'var(--bg-paper)',
          subtle: 'var(--bg-paper-alt)',
          card: 'var(--bg-card)',
          base: 'var(--bg-paper)',
          elevated: 'var(--bg-card)',
        },
        text: {
          primary: 'var(--ink)',
          secondary: 'var(--ink-soft)',
          muted: 'var(--ink-muted)',
        },
        accent: {
          pink: 'var(--pink)',
          pinkSoft: 'var(--pink-soft)',
          pinkStrong: 'var(--pink-strong)',
          pinkDeep: 'var(--pink-deep)',
          blue: 'var(--pink)',
          cyan: 'var(--pink-strong)',
          indigo: 'var(--pink-deep)',
          emerald: 'var(--pink-soft)',
        },
        border: {
          subtle: 'var(--border)',
          strong: 'var(--border-strong)',
        },
        borderLegacy: {
          subtle: 'var(--border)',
          strong: 'var(--border-strong)',
        },
      },
      fontFamily: {
        display: ['"Archivo Black"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        script: ['Caveat', 'cursive'],
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(43,38,32,0.08), 0 24px 80px rgba(43,38,32,0.14)',
      },
      backgroundImage: {
        'hero-gradient':
          'linear-gradient(135deg, rgb(232 160 196 / 0.28), rgb(217 111 160 / 0.18) 40%, rgb(168 71 122 / 0.1) 72%, transparent)',
        grain: 'radial-gradient(circle at 50% 50%, rgba(43,38,32,0.04) 0, rgba(43,38,32,0.0) 60%)',
      },
      backdropBlur: {
        xl: '24px',
      },
    },
  },
  plugins: [],
} satisfies Config;
