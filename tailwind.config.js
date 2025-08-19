/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0051b9',
        secondary: '#475467',
        sectionBg: '#F9FAFB',
        green: {
          500: '#25D366', // Color oficial de WhatsApp
          600: '#128C7E',
        },
      },
    },
    fontFamily: {
      sans: ['Inter', 'sans-serif'],
    },
    fontSize: {
      'base': '14px', // Define 'base' como 14px
    },
  },
  plugins: [],
}