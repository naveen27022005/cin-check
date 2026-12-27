/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['"Spline Sans Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      colors: {
        primary: {
          DEFAULT: '#9B51B5',
          hover: '#7D3C98',
          tint: '#F3E8F9',
          'on-tint': '#6D2487',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          subtle: '#FAFAFC',
        },
        ink: {
          DEFAULT: '#1F2937',
          muted: '#4B5563',
          subtle: '#6B7280',
        },
        line: {
          DEFAULT: '#E5E7EB',
          strong: '#D1D5DB',
        },
        glow: {
          lavender: '#EDE4F7',
          peach: '#FCECE4',
        },
        status: {
          active: '#DCFCE7',
          'on-active': '#166534',
          llp: '#F3E8F9',
          'on-llp': '#6B21A8',
          error: '#FEE2E2',
          'on-error': '#991B1B',
          warning: '#FEF3C7',
          'on-warning': '#92400E',
        },
        segment: {
          blue: '#EFF6FF',
          'on-blue': '#1E40AF',
          teal: '#F0FDFA',
          'on-teal': '#115E59',
          indigo: '#EEF2FF',
          'on-indigo': '#3730A3',
          rose: '#FFF1F2',
          'on-rose': '#9F1239',
        },
      },
      boxShadow: {
        elevated:
          '0 12px 32px -8px rgba(31, 41, 55, 0.08), 0 2px 6px -1px rgba(31, 41, 55, 0.04)',
      },
    },
  },
  plugins: [],
};
