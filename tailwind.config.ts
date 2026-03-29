import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/features/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Light theme
        "light-bg": "#faf6f1",
        "light-card": "#fffaf5",
        "light-text": "#5c3b1e",
        "light-text-sec": "#8b4513",
        "light-border": "#8b4513",
        "light-border-sec": "#d4b28c",
        "light-shadow": "#8b4513",
        "light-shadow-sec": "#d4b28c",
        // Dark theme
        "dark-bg": "#1a1410",
        "dark-card": "#2c241e",
        "dark-text": "#e8d5c0",
        "dark-text-sec": "#d4b28c",
        "dark-border": "#d4b28c",
        "dark-border-sec": "#8b4513",
        "dark-shadow": "#000000",
        "dark-shadow-sec": "#3a2a1e",
      },
      fontFamily: {
        arteon: ["var(--font-arteon)", "serif"],
        inter: ["var(--font-inter)", "sans-serif"],
        sans: ["var(--font-inter)", "sans-serif"],
      },
      keyframes: {
        goldShimmer: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        skillFill: {
          from: { width: "0" },
          to: { width: "var(--skill-level)" },
        },
        float: {
          "0%, 100%": { transform: "translate(0, 0) rotate(45deg)" },
          "50%": { transform: "translate(10px, 10px) rotate(45deg)" },
        },
        pulseDot: {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.5", transform: "scale(1.2)" },
        },
      },
      animation: {
        goldShimmer: "goldShimmer 5s ease infinite",
        skillFill: "skillFill 1.5s ease-out forwards",
        float: "float 8s ease-in-out infinite",
        pulseDot: "pulseDot 2s infinite",
      },
      backgroundSize: {
        "200": "200% 200%",
      },
      boxShadow: {
        "deco-sm": "4px 4px 0 var(--shadow-sec)",
        "deco-md": "6px 6px 0 var(--shadow-sec)",
        "deco-lg": "12px 12px 0 var(--shadow)",
        "deco-hero": "20px 20px 0 var(--shadow-sec)",
        "deco-card-hover": "16px 16px 0 var(--shadow)",
      },
    },
  },
  plugins: [],
};

export default config;
