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
        bg:       "#0D0F0C",
        bg2:      "#111209",
        bg3:      "#161810",
        border:   "#1E2118",
        gold:     "#C4975A",
        "gold-dim": "#7A5C2E",
        "gold-hi":  "#D4AA6A",
        text:     "#E2DDD0",
        muted:    "#4A4840",
        dim:      "#282618",
        green:    "#3A6840",
        red:      "#683A3A",
      },
      fontFamily: {
        syne:   ["Syne", "sans-serif"],
        mono:   ["DM Mono", "monospace"],
      },
      fontSize: {
        "2xs": "0.625rem",
      },
      spacing: {
        "18": "4.5rem",
        "88": "22rem",
        "sidebar": "220px",
        "right-panel": "280px",
      },
      borderColor: {
        DEFAULT: "#1E2118",
      },
      animation: {
        pulse2: "pulse2 2s ease-in-out infinite",
      },
      keyframes: {
        pulse2: {
          "0%, 100%": { opacity: "1" },
          "50%":      { opacity: "0.3" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
