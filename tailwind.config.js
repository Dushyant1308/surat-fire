/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        agnix: {
          primary: "#E1393E",
          cta: "#C62828",
          dark: "#333B3E",
          charcoal: "#333B3E",
        },
      },
      fontFamily: {
        sans: ["Segoe UI", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        executive: "0.12em",
      },
    },
  },
  plugins: [],
};
