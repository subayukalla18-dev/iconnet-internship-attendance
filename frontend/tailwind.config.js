/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class", // 🔥 WAJIB untuk toggle manual

  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],

  theme: {
    extend: {
      colors: {
        primary: "#22c55e",
        danger: "#ef4444",
        warning: "#facc15",
        darkbg: "#111827",
      },

      boxShadow: {
        soft: "0 2px 10px rgba(0,0,0,0.08)",
        card: "0 4px 20px rgba(0,0,0,0.1)",
      },

      borderRadius: {
        xl2: "1rem",
      },

      fontFamily: {
        sans: ["Inter", "sans-serif"], // 🔥 biar modern
      },
    },
  },

  plugins: [],
};