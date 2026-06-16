import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        graphite: "#061B3A",
        ink: "#08234A",
        cyanTech: "#00B5E2",
        greenTech: "#1D7BFF",
        paper: "#F5FAFF"
      },
      boxShadow: {
        premium: "0 24px 70px rgba(7, 17, 18, 0.16)",
        glow: "0 0 42px rgba(34, 211, 238, 0.24)"
      }
    }
  },
  plugins: []
};

export default config;
