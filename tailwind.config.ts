import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#17211c",
        mist: "#eef5f0",
        fern: "#2f6f4e",
        citrine: "#d4a72c",
        clay: "#b85c38",
      },
      boxShadow: {
        soft: "0 18px 60px rgba(23, 33, 28, 0.10)",
      },
    },
  },
  plugins: [],
};

export default config;
