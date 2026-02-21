import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx}"],
  theme: {
    extend: {
      colors: {
        theme: {
          bg: "#f7f4ee",
          panel: "#fffdf8",
          text: "#1d2733",
          muted: "#596576",
          border: "#d8cfbf",
          primary: "#0c6b58",
          "primary-strong": "#084f42",
          focus: "rgba(12, 107, 88, 0.2)",
        },
      },
      fontFamily: {
        sans: ["Noto Sans Myanmar", "Myanmar Text", "Padauk", "sans-serif"],
        heading: ["Source Serif 4", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
