import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        black: "#000000",
        white: "#ffffff",
        volt: "#CEFF00",
        neon: "#D9FF00",
        sport: "#E60000",
        electric: "#4D7CFF",
        hyper: "#8B5CFF",
        aqua: "#00E6FF",
        coolgray: {
          100: "#F5F5F5",
          300: "#B3B3B3",
          500: "#757575",
          700: "#3A3A3A",
          900: "#111111",
        },
      },
      fontFamily: {
        heading: ["var(--font-bebas)", "Helvetica Neue", "Arial Black", "sans-serif"],
        body: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 40px rgba(206, 255, 0, 0.35)",
        soft: "0 12px 40px rgba(0,0,0,0.35)",
      },
      backgroundImage: {
        "radial-volt": "radial-gradient(circle at 20% 20%, rgba(206,255,0,0.35), rgba(0,0,0,0) 55%)",
        "conic-energy":
          "conic-gradient(from 180deg at 50% 50%, rgba(217,255,0,0.5), rgba(0,0,0,0.05), rgba(230,0,0,0.35))",
        "spectrum-glow":
          "radial-gradient(circle at 50% 50%, rgba(0,230,255,0.35), rgba(77,124,255,0.25), rgba(139,92,255,0.18), rgba(0,0,0,0) 70%)",
        "linear-hyper":
          "linear-gradient(120deg, rgba(0,230,255,0.25), rgba(77,124,255,0.3), rgba(139,92,255,0.25))",
      },
    },
  },
  plugins: [],
};

export default config;
