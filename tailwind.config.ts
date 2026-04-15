import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0A0A0B",
        panel: "#121316",
        card: "#17191D",
        line: "#242830",
        text: {
          primary: "#F5F7FA",
          secondary: "#B7BDC7",
          muted: "#7E8794",
        },
        brand: {
          primary: "#D9DDE3",
          lime: "#C7FF4D",
          blue: "#5CA9FF",
        },
      },
      boxShadow: {
        soft: "0 8px 30px rgba(0,0,0,0.24)",
        deep: "0 20px 60px rgba(0,0,0,0.45)",
        glow: "0 0 0 1px rgba(199,255,77,0.18), 0 12px 40px rgba(199,255,77,0.08)",
      },
      borderRadius: {
        xl2: "28px",
      },
      backgroundImage: {
        "grid-overlay":
          "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};

export default config;
