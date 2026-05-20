/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#0d0d14',
        gold: '#c9a84c',
        cream: '#f5f0e8',
        crimson: '#8b1a1a',
      },
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
        noto: ['"Noto Serif JP"', 'serif'],
      },
    },
  },
  plugins: [],
}
