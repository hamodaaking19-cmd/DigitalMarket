/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        display: ["Georgia", "serif"],
      },
    },
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        sm: "2rem",
        lg: "4rem",
      },
    },
  },
  plugins: [
    require("tailwindcss-animate"),
    function ({ addUtilities }) {
      addUtilities({
        ".bg-grid": {
          backgroundImage: "url('/assets/grid-pattern.svg')",
        },
        ".bg-grid-small": {
          backgroundImage: "url('/assets/grid-pattern-small.svg')",
        },
      }, {
        theme: {
          colors: {
            grid: "#1e293b",
          },
        },
      });
    },
  ],
}

