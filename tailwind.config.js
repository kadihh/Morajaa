/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        arabic: ["'Noto Sans Arabic'", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
