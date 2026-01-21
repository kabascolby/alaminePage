/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        alamine: {
          50: '#f2f7fc',
          100: '#e1eff8',
          500: '#0066cc', // Corporate Blue
          600: '#0052a3',
          800: '#003366', // Deep Navy
          900: '#002244', // Very Dark Navy
        },
        energy: {
          500: '#00a651', // Computacenter-esque Green accent
          600: '#008541',
        }
      }
    },
  },
  plugins: [],
}
