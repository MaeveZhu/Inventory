/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        jlr: {
          green: '#1f2937', // Using gray-800 as base, will customize to JLR green
          'green-800': '#166534',
          'green-700': '#15803d',
          'green-600': '#16a34a',
        }
      }
    },
  },
  plugins: [],
}
