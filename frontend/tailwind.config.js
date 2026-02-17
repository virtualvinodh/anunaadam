/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f5f7fa',
          100: '#eaeef4',
          200: '#d1dae6',
          300: '#a8bad1',
          400: '#7a94b7',
          500: '#5a77a0',
          600: '#475e84',
          700: '#3a4c6c',
          800: '#32415b',
          900: '#2d384d',
          950: '#1e2432',
        },
      },
    },
  },
  plugins: [],
}
