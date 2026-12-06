/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        signal: '#FF5A1F',
        'signal-orange': '#FF5A1F',
        'signal-hover': '#E54A12',
        'yard-amber': '#F59E0B',
        carbon: '#202020',
        navy: '#0B0F17',
        'navy-deep': '#070A10',
        'navy-surface': '#0F1521',
        'ops-steel': '#38BDF8',
        'ops-emerald': '#34D399',
      },
      fontFamily: {
        display: ["'Barlow Condensed'", "'Inter'", 'sans-serif'],
        sans: ["'Inter'", '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ["'JetBrains Mono'", 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      maxWidth: {
        terminal: '1400px',
      },
      keyframes: {
        ocrScan: {
          '0%, 100%': { transform: 'translateY(0%)' },
          '50%': { transform: 'translateY(100%)' },
        },
        ediRowPulse: {
          '0%, 100%': { opacity: '0.35' },
          '50%': { opacity: '1' },
        },
      },
      animation: {
        'ocr-scan': 'ocrScan 2.6s ease-in-out infinite',
        'edi-pulse': 'ediRowPulse 2.2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
