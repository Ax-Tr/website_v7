import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-instrument)", "Georgia", "serif"]
      },
      colors: {
        ink: "#f7fbff",
        midnight: "#050812"
      },
      boxShadow: {
        glass: "0 34px 120px rgba(0, 0, 0, 0.46)"
      }
    }
  },
  plugins: []
};

export default config;
