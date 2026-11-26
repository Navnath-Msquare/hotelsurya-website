/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#fdfbf7',
          100: '#f9f5ec',
          200: '#f2e8d3',
          300: '#ebd9b5',
          400: '#dec07e',
          500: '#c59b27',
          600: '#b0841b',
          700: '#926716',
          800: '#775217',
          900: '#634418',
        },
        royal: {
          800: '#141c2e',
          900: '#0d1322',
          950: '#070b14',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
      }
    },
  },
  plugins: [],
}
