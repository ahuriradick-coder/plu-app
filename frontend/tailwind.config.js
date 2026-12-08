/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        plu: { yellow: "#FFFF01", red: "#D4141C", ink: "#0B0B0B", paper: "#E9E4DA", gold: "#D4AF37" },
        ink: { 50: "#F7F7F8", 100: "#EEEFF1", 200: "#D5D7DC", 300: "#B0B4BC", 400: "#7C8290", 500: "#565D6B", 600: "#3D434E", 700: "#2A2F38", 800: "#181B20", 900: "#0B0B0B" },
      },
      fontFamily: { sans: ["Inter", "system-ui", "sans-serif"] },
      boxShadow: { card: "0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)" }
    }
  },
  plugins: [],
};
