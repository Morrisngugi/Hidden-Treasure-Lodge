import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#391B0F",
        gold: "#9F8A61",
        goldContrast: "#806C47",
        goldOnDark: "#D8BE7D",
        cream: "#FCF8F2",
        stone: "#6F5E48",
        forest: "#3B591C",
        charcoal: "#2B2B28",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Arial", "sans-serif"],
        script: ["var(--font-script)", "cursive"],
      },
      boxShadow: {
        quiet: "0 12px 40px rgba(57, 27, 15, 0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
