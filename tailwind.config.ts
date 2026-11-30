import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-plus-jakarta)", "var(--font-hind-siliguri)", "sans-serif"],
        bangla: ["var(--font-hind-siliguri)", "var(--font-plus-jakarta)", "sans-serif"],
      },
      colors: {
        brand: {
          navy: "#0F172A",
          slate: "#1E293B",
          emerald: "#10B981",
          emeraldDark: "#059669",
          amber: "#F59E0B",
          amberDark: "#D97706",
          surface: "#F8FAFC",
        },
      },
    },
  },
  plugins: [],
};

export default config;

