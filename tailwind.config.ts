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
      fontFamily: {
        sans: ["Inter", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
      },
      animation: {
        "fade-in": "fadeIn 0.35s ease-out both",
        "scale-in": "scaleIn 0.25s ease-out both",
        "slide-in": "slideIn 0.35s ease-out both",
        "spin": "spin 1s linear infinite",
        "ping": "ping 1s cubic-bezier(0, 0, 0.2, 1) infinite",
        "bounce": "bounce 1s infinite",
      },
    },
  },
  plugins: [],
};

export default config;
