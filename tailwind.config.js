/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        laranja: { DEFAULT: '#F55900', hover: '#FF6E1A' },
        noite: { DEFAULT: '#0B0807', alta: '#1B1614' },
        claro: { DEFAULT: '#F4F4F5', suave: '#C4BCB7' },
        tinta: { DEFAULT: '#14100E', suave: '#57514D' },
        linha: { escuro: '#3A322E', claro: '#D9D8DA' },
      },
      fontFamily: {
        sans: ['"Host Grotesk"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
