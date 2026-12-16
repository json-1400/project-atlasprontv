import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          purple: "#7410DA",
          purpleHover: "#5E0DB3",
          lilac: "#F3E8FF",
          lime: "#C8D83C",
          emerald: "#008060",
          emeraldHover: "#006E52",
          slate: "#0F172A",
          accent: "#1E293B",
          canvas: "#F6F6F7",
          border: "#E3E3E3",
          polarisTop: "#1A1A1A",
          polarisNav: "#EBEBEB",
        },
      },
    },
  },
  plugins: [],
};

export default config;
