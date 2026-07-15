import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#17202A",
        mist: "#F5F7FA",
        ocean: "#116466",
        leaf: "#2F855A",
        solar: "#F2B84B",
        coral: "#D95D39"
      },
      boxShadow: {
        panel: "0 24px 70px rgba(23, 32, 42, 0.10)"
      }
    }
  },
  plugins: []
};

export default config;
