import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          green:       "#2D4A2D",
          "green-mid": "#3D6B3D",
          "green-light":"#4E8B4E",
          cream:       "#F5EFE0",
          "cream-dark":"#EDE3CC",
          beige:       "#D9C9A8",
          brown:       "#7A5C3C",
          "brown-light":"#A07850",
          gold:        "#B8942A",
          "gold-light":"#D4AF5A",
        },
      },
      fontFamily: {
        display: ["'Playfair Display'", "Georgia", "serif"],
        body:    ["'Lora'", "Georgia", "serif"],
        sans:    ["'Source Sans 3'", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "paw-pattern": "url('/paw-pattern.svg')",
      },
    },
  },
  plugins: [],
};
export default config;
