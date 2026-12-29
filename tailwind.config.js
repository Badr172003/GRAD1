/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        automa: {
          bg: "#050705",
          secondaryBg: "#09110C",
          card: "#0D1510",
          text: "#F5FFF8",
          muted: "#A0AEA5",
          green: "#00FF88",
          secondaryGreen: "#00D474",
          darkGreen: "#063D27",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        display: ["var(--font-space)", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
      boxShadow: {
        "cyber-sm": "0 10px 30px -15px rgba(0, 255, 136, 0.35)",
      },
      backgroundImage: {
        "radial-emerald": "radial-gradient(circle at 50% 0%, rgba(0,255,136,0.12), transparent 55%)",
      },
    },
  },
  plugins: [],
};