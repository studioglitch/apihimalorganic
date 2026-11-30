/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,ts,jsx,tsx}',
    './src/app/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'himal-primary': '#244C38', // Forest Green
        'himal-secondary': '#63845A', // Leaf Green
        'himal-snow': '#F7F8F3', // Snow White
        'himal-earth': '#806044', // Earth Brown
        'himal-gold': '#C9A45C', // Himalayan Gold
        'himal-charcoal': '#303630', // Charcoal
        'himal-maroon': '#8A1E2D', // Logo accent
      },
      fontFamily: {
        neBody: ['Noto Sans Devanagari', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        neHeading: ['Noto Serif Devanagari', 'Georgia', 'serif'],
        enBody: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        enHeading: ['Poppins', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
