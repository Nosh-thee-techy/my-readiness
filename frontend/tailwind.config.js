/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: "#0F3D2E",
          deep: "#0A2A20",
          leaf: "#1F7A4D",
          mint: "#E8F5EE",
        },
        gold: {
          DEFAULT: "#C4A35A",
          soft: "#F3E8C9",
        },
        clay: {
          DEFAULT: "#C45C26",
          soft: "#F8E6DC",
        },
        cream: "#F7F3EA",
        ink: "#1A1A1A",
      },
      fontFamily: {
        sans: ["DM Sans", "system-ui", "sans-serif"],
        display: ["Fraunces", "Georgia", "serif"],
      },
      boxShadow: {
        card: "0 10px 30px -18px rgba(15, 61, 46, 0.45)",
      },
    },
  },
  plugins: [],
};
