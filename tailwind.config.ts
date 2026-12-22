import type { Config } from "tailwindcss";

// Palette carried over from the original MaysterPRO HTML prototype.
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      screens: { lg: "960px" },
      colors: {
        // Public marketing site (/site)
        rp: {
          brown: "#451C06",
          night: "#131313",
          ink: "#1d1b19",
          bone: "#ffffff",
          cream: "#f5f4f1",
          clay: "rgb(var(--rp-a) / <alpha-value>)",
          blush: "rgb(var(--rp-a2) / <alpha-value>)",
          mute: "#77726c",
        },
        brand: {
          dark: "#1F4E78",
          med: "#2E75B6",
          light: "#DDEBF7",
          green: "#E2EFDA",
          orange: "#FCE4D6",
          yellow: "#FFF2CC",
          line: "#dfe6ee",
          txt: "#1f2733",
          muted: "#8a96a3",
          danger: "#d64545",
        },
      },
      fontFamily: {
        display: ["var(--font-body)", "Arial", "sans-serif"],
        body: ["var(--font-body)", "-apple-system", "Segoe UI", "sans-serif"],
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "Arial",
          "sans-serif",
        ],
      },
      boxShadow: {
        card: "0 1px 4px rgba(0,0,0,.05)",
        header: "0 2px 8px rgba(0,0,0,.15)",
      },
    },
  },
  plugins: [],
};

export default config;
