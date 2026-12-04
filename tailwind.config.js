/** @type {import('tailwindcss').Config} */
// Palette values are the portfolio's original brand colours (unchanged).
// Names describe each colour's role in the redesign. Keep these in sync with
// the CSS variables in src/index.css (hex here so opacity modifiers work).
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#17151B", // obsidian
          raised: "#211D26", // charcoal
          high: "#29232F", // plum
        },
        violet: "#76627F", // dusty purple
        lavender: "#A995B8",
        gold: {
          DEFAULT: "#C6A76B",
          light: "#E0C58F",
        },
        ivory: "#F4F0F5",
        silver: "#AAA2AF",
        ash: "#77717E", // decorative / >=18px only
      },
      fontFamily: {
        sans: ['"Mona Sans"', "system-ui", "sans-serif"],
        serif: ['"Newsreader"', "Georgia", "serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      fontSize: {
        // Perfect-fourth scale (1.333), fluid at the top end
        xs: ["0.875rem", { lineHeight: "1.4" }], // 14
        sm: ["1rem", { lineHeight: "1.5" }], // 16
        base: ["1.125rem", { lineHeight: "1.6" }], // 18
        lg: ["1.5rem", { lineHeight: "1.35" }], // 24
        xl: ["clamp(1.6rem, 1.2rem + 1.4vw, 2rem)", { lineHeight: "1.2" }], // 32
        "2xl": ["clamp(1.9rem, 1.3rem + 2vw, 2.625rem)", { lineHeight: "1.1" }], // 42
        "3xl": ["clamp(2.25rem, 1.4rem + 3vw, 3.5rem)", { lineHeight: "1.05" }], // 56
        "4xl": ["clamp(2.75rem, 1.5rem + 4.5vw, 4.69rem)", { lineHeight: "1" }], // 75
        "5xl": ["clamp(3.25rem, 1.5rem + 6.5vw, 6.25rem)", { lineHeight: "0.95" }], // 100
        "6xl": ["clamp(3.75rem, 1.2rem + 9vw, 8.3rem)", { lineHeight: "0.92" }], // 133
      },
      spacing: {
        // 8px base rhythm used for section and block spacing
        13: "6.5rem", // 104
        21: "10.5rem", // 168
      },
      maxWidth: {
        page: "1440px",
        measure: "68ch",
      },
      borderRadius: {
        DEFAULT: "2px",
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
};
