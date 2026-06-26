/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        kemiprimary: {
          50: "#fff5f1",
          100: "#ffe7de",
          200: "#ffd0c1",
          300: "#ffae9a",
          400: "#ff7f68",
          500: "#eb5424", // Corporate Orange
          600: "#d93c12",
          700: "#b52d0a",
          800: "#94250b",
          900: "#7a210d",
        },
        kemicharcoal: {
          50: "#f8fafc",
          100: "#f1f5f9",
          200: "#e2e8f0",
          300: "#cbd5e1",
          400: "#94a3b8",
          500: "#64748b",
          600: "#475569",
          700: "#334155",
          800: "#1e293b",
          900: "#1a1d20", // Brochure Dark Gray
        },
      },
      boxShadow: {
        soft: "0 10px 30px rgba(0,0,0,0.05)",
        highlight: "0 4px 20px rgba(235, 84, 36, 0.15)",
      },
    },
  },
  plugins: [],
};

