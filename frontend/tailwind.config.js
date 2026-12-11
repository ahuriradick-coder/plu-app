/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  safelist: [
    {
      pattern: /(bg|text|border|ring)-(surface|surface-alt|accent|danger|warning|success|muted|subtle|text|bg|border)/,
    },
    "grid-cols-1", "grid-cols-2", "grid-cols-3", "grid-cols-4"
  ],
  theme: {
    extend: {
      colors: {
        bg: "var(--plu-bg)",
        surface: "var(--plu-surface)",
        "surface-alt": "var(--plu-surface-alt)",
        text: "var(--plu-text)",
        muted: "var(--plu-muted)",
        subtle: "var(--plu-subtle)",
        border: "var(--plu-border)",
        accent: "var(--plu-accent)",
        success: "var(--plu-success)",
        warning: "var(--plu-warning)",
        danger: "var(--plu-danger)",
      },
    },
  },
  plugins: [],
}
