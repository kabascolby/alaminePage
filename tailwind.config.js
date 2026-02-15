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
          200: '#c3dff1',
          300: '#8fc0e4',
          400: '#5aa0d4',
          500: '#0066cc', // Corporate Blue
          600: '#0052a3',
          700: '#004080',
          800: '#003366', // Deep Navy
          900: '#002244', // Very Dark Navy
        },
        energy: {
          50: '#eafff2',
          100: '#d0fae0',
          200: '#a3f4c2',
          300: '#6ae89d',
          400: '#34d874',
          500: '#00a651', // Computacenter-esque Green accent
          600: '#008541',
          700: '#006b35',
          800: '#005229',
          900: '#00401f',
          950: '#002312',
        }
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        fadeIn: 'fadeIn 0.4s ease-out',
        fadeInUp: 'fadeInUp 0.5s ease-out',
      }
    },
  },
  plugins: [],
}
