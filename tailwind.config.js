/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'rose-gold': {
          100: '#FFE5E0',
          200: '#FFD4CC',
          300: '#FFB8AD',
          400: '#E8A598',
          500: '#D4918A',
          600: '#B87F7A',
          700: '#9D6B66',
          800: '#7D5550',
          900: '#5C3F3B',
        },
      },
    },
  },
  plugins: [],
};
