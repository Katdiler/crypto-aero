import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        aero: {
          sky: "#7ec8e3",
          deep: "#1e5f8c",
          leaf: "#8bc34a",
          foam: "#e8f6fb",
          glass: "rgba(255,255,255,0.35)",
        },
      },
      fontFamily: {
        aero: ['"Segoe UI"', "Frutiger", "system-ui", "sans-serif"],
      },
      boxShadow: {
        aero: "0 8px 32px rgba(30, 95, 140, 0.25), inset 0 1px 0 rgba(255,255,255,0.6)",
        soft: "0 2px 12px rgba(30, 95, 140, 0.15)",
      },
      backdropBlur: { aero: "18px" },
      animation: {
        float: "float 12s ease-in-out infinite",
        shine: "shine 6s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0) translateX(0)" },
          "50%": { transform: "translateY(-30px) translateX(15px)" },
        },
        shine: {
          "0%,100%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
