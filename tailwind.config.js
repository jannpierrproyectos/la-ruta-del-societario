/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        amarillo: '#FFCD00',
        'amarillo-claro': '#FFF6CC',
        rojo: '#C8102E',
        negro: '#111111',
        cpa: '#2B2B2B',
        texto: '#3A3A3A',
        secundario: '#4A4A4A',
        papel: '#FAFAF7',
        fondo: '#F4F3EF',
      },
      fontFamily: {
        display: ['"Barlow Condensed"', '"Arial Narrow"', 'sans-serif'],
        sans: ['"Public Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
