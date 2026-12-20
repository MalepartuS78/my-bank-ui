/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        granite: {
          DEFAULT: '#1a1a1a',
          800: '#232323',
          700: '#2e2e2e',
        },
        steel: {
          DEFAULT: '#4a6fa5',
          light: '#6b8fc4',
          dark: '#3a5680',
        },
        fog: '#8a93a0',
        limestone: '#d8d4cc',
        rust: '#a55a4a',
      },
    },
  },
  plugins: [],
}