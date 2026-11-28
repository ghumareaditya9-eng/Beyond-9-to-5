/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#F2F7F4',
          100: '#E1EDE6',
          200: '#C2DBCF',
          300: '#9BC3B1',
          400: '#6FA690',
          500: '#4D8A72',
          600: '#386E59',
          700: '#2A5544',
          800: '#1E3E32',
          900: '#152C23',
          950: '#0B1813',
        },
        adventure: {
          orange: '#E06A26',
          'orange-hover': '#C95A19',
          'orange-light': '#FFF3EB',
          charcoal: '#181E1C',
          'charcoal-light': '#242C29',
          offwhite: '#F8F9F5',
          sand: '#ECEEE6',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'Plus Jakarta Sans', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 10px 25px -5px rgba(21, 44, 35, 0.08), 0 8px 10px -6px rgba(21, 44, 35, 0.04)',
        'elevated': '0 20px 35px -10px rgba(21, 44, 35, 0.14), 0 10px 15px -8px rgba(21, 44, 35, 0.08)',
      }
    },
  },
  plugins: [],
}
