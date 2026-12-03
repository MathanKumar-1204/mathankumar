/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        obsidian: "#17151B",
        charcoal: "#211D26",
        plum: "#29232F",
        "dusty-purple": "#76627F",
        lavender: "#A995B8",
        gold: "#C6A76B",
        "gold-light": "#E0C58F",
        "ivory": "#F4F0F5",
        "silver-muted": "#AAA2AF",
        "ash-muted": "#77717E",
      },
      fontFamily: {
        display: ['"Space Grotesk"', "system-ui", "sans-serif"],
        sans: ['"Inter"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      backdropBlur: {
        sm: "4px",
      },
      boxShadow: {
        "gold-glow": "0 0 30px -5px rgba(198, 167, 107, 0.25)",
        "purple-glow": "0 0 40px -8px rgba(118, 98, 127, 0.35)",
      },
    },
  },
  plugins: [],
};
