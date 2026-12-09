/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html'],
  theme: {
    extend: {
      colors: {
        ink: '#0b0b0b',
        brand: { DEFAULT: '#f5c518', dark: '#d9a900', soft: '#fff6d6' },
        paper: '#fafaf7',
        line: '#ececea',
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: { lift: '0 14px 34px -14px rgba(0,0,0,.28)' },
    },
  },
  plugins: [],
};
