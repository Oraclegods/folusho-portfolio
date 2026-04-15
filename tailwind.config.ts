// tailwind.config.ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        darkBg: "#0a0c10",      // Deep navy/black background
        cardBg: "#11141b",      // Slightly lighter for cards
        accentBlue: "#2563eb",  // Primary button blue
      },
    },
  },
  plugins: [],
};
export default config;