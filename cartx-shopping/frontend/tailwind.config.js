/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx,css}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#d1d5db', // gray-300
        secondary: '#9ca3af', // gray-400
      }
    },
  },
  plugins: [],
}