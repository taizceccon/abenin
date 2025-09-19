/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: "#1da1f2",       // bleu clair
        'primary-dark': "#0d8ddb", // bleu foncé pour hover
        secondary: "#60a5fa",     // couleur secondaire
      }
    },
  },
  plugins: [],
}