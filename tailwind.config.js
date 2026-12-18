/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter"', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'Cambria', 'serif'],
        display: ['"Space Grotesk"', '"Inter"', 'system-ui', 'sans-serif'],
      },
      colors: {
        s1: {
          peach: '#FFB38A',
          coral: '#FF8E72',
          lavender: '#C9B8FF',
          cream: '#FFF4E6',
          gold: '#FFD166',
          ink: '#3A2635',
        },
        s2: {
          void: '#070B1A',
          navy: '#0D1530',
          purple: '#1B1136',
          cyan: '#22D3EE',
          teal: '#06B6D4',
          violet: '#A78BFA',
        },
        s3: {
          obsidian: '#0A0A0A',
          charcoal: '#141414',
          gold: '#D4AF37',
          champagne: '#F2E2B6',
          ivory: '#F5F2EB',
        },
      },
      animation: {
        'cursor-blink': 'cursorBlink 1s steps(2, start) infinite',
        'float-slow': 'floatSlow 8s ease-in-out infinite',
        'float-slower': 'floatSlow 12s ease-in-out infinite reverse',
        'pulse-soft': 'pulseSoft 3.5s ease-in-out infinite',
        'scanline': 'scanline 8s linear infinite',
      },
      keyframes: {
        cursorBlink: {
          '0%, 49%': { opacity: '1' },
          '50%, 100%': { opacity: '0' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translate3d(0, 0px, 0) rotate(var(--tw-rotate, 0deg))' },
          '50%': { transform: 'translate3d(0, -12px, 0) rotate(calc(var(--tw-rotate, 0deg) + 1deg))' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.55' },
          '50%': { opacity: '1' },
        },
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
      },
      boxShadow: {
        's1-window': '0 24px 60px -15px rgba(109, 55, 80, 0.28), 0 0 0 1px rgba(255,255,255,0.6) inset',
        's2-glow': '0 0 28px rgba(34, 211, 238, 0.22), inset 0 0 1px rgba(34, 211, 238, 0.4)',
        's3-gold': '0 0 40px rgba(212, 175, 55, 0.14)',
      },
    },
  },
  plugins: [],
};
