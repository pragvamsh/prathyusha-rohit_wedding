/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        burgundy: {
          DEFAULT: '#6B1B2A',
          dark: '#4A1020',
          light: '#8B2535',
        },
        gold: {
          DEFAULT: '#C9A84C',
          light: '#E2C97E',
          pale: '#F5E9C8',
        },
        ivory: '#FAF6EF',
        cream: '#F5EDD8',
        blush: {
          DEFAULT: '#E8B4B8',
          light: '#F5D6D9',
        },
        beige: '#D4B896',
      },
      fontFamily: {
        script: ['"Great Vibes"', 'cursive'],
        serif: ['"Cormorant Garamond"', 'serif'],
        classic: ['"Libre Baskerville"', 'serif'],
        sans: ['Lato', 'sans-serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #C9A84C 0%, #E2C97E 50%, #C9A84C 100%)',
        'burgundy-gradient': 'linear-gradient(135deg, #4A1020 0%, #6B1B2A 100%)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'fadeIn': 'fadeIn 1s ease',
        'fadeInUp': 'fadeInUp 0.9s ease',
      },
    },
  },
  plugins: [],
}
