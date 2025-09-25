/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        yuny: {
          purple: 'hsl(var(--yuny-purple))',
          yellow: 'hsl(var(--yuny-yellow))',
          blue: 'hsl(var(--yuny-blue))',
          green: 'hsl(var(--yuny-green))',
        }
      }
    },
  },
  plugins: [],
}
