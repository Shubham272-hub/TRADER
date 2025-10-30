/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FAF6EF',
        gold: '#C8A951',
        'royal-blue': '#1A73E8',
        charcoal: '#1E1E1E',
      },
      fontFamily: {
        playfair: ['Playfair Display', 'serif'],
        poppins: ['Poppins', 'sans-serif'],
        orbitron: ['Orbitron', 'monospace'],
      },
    },
  },
  plugins: [],
};
