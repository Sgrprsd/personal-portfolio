/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["DM Sans", "system-ui", "sans-serif"],
        mono: ["DM Mono", "Fira Code", "monospace"],
        display: ["Syne", "sans-serif"],
      },
      colors: {
        accent: {
          DEFAULT: "#0066FF",
          hover: "#0052CC",
          muted: "#E8F0FF",
        },
        // Dark surface palette
        surface: {
          DEFAULT: "#0A0A0A",
          elevated: "#111111",
          border: "#1E1E1E",
          subtle: "#161616",
        },
      },
      transitionProperty: {
        theme: "color, background-color, border-color, fill, stroke",
      },
      transitionDuration: {
        250: "250ms",
      },
      animation: {
        "fade-in": "fadeIn 0.4s ease forwards",
      },
      keyframes: {
        fadeIn: {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
