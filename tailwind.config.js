/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        forestDeep: '#022C22',
        forestGreen: '#064E3B',
        slateChrome: '#0F172A',
        workspaceBg: '#F4F7F5',
        emeraldTrust: '#059669',
        amberRecycle: '#D97706',
        cyanTelemetry: '#0284C7',
        roseHazard: '#E11D48',
      },
    },
  },
  plugins: [],
};
