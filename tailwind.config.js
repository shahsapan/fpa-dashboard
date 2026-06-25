/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#e6eaf2',
          100: '#ccd5e5',
          200: '#99abcb',
          300: '#6681b1',
          400: '#335797',
          500: '#1a365d',
          600: '#152b4a',
          700: '#102038',
          800: '#0a1525',
          900: '#050b13',
        },
        accent: {
          green: '#38a169',
          orange: '#dd6b20',
          red: '#e53e3e',
        }
      }
    },
  },
  plugins: [],
}
