/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        pastel: {
          green: "#d4edda",
          blue: "#d1ecf1",
          yellow: "#fff3cd",
          red: "#f8d7da",
          pink: "#f8bbd0",
          purple: "#e1bee7",
        }
      },
      fontFamily: {
        varela: ['"Varela Round"', 'sans-serif'],
        space: ['"Space Mono"', 'monospace'],
        display: ['"Varela Round"', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
