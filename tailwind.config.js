/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./tu-do-be.html",
    "./do-be-*.html",
    "./cam-nang/**/*.html",
    "./san-pham/**/*.html",
    "./app.js",
    "./studio3d.js",
    "./data.js"
  ],
  theme: {
    extend: {
      colors: {
        cream: '#F4F4F4',
        sand: '#EAEAEA',
        ink: '#1B050B',
        muted: '#595959',
        coral: '#EB1751',
        tealbrand: '#B8966E',
        tealbright: '#CBB08E',
        sunny: '#F4A261',
        mint: '#B8966E',
        skykid: '#8C6B47',
        borderwarm: '#E5E7EB',
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'sans-serif'],
        display: ['Space Grotesk', 'Montserrat', 'sans-serif'],
      }
    }
  },
  plugins: []
};
