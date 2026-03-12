/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        neon: '#00ff41',
        dark: '#0a0a0a',
        panel: '#0d1117',
      },
      fontFamily: {
        mono: ['"Share Tech Mono"', 'monospace'],
        sans: ['"Rajdhani"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}