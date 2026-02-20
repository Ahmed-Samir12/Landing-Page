/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './products.html', './**/*.html'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        oat: '#F4F1EC',
        charcoal: '#1E1E1E',
        sage: '#6E8B74',
        wood: '#8B5E3C',
      },
      fontFamily: {
        serif: ['Playfair Display', 'serif'],
        sans: ['Cairo', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
