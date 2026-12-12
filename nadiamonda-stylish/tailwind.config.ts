import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: "#0B192C", light: "#12243D", border: "#1A2F4C" },
        tealbrand: { DEFAULT: "#008080", dark: "#006666" },
        gold: { DEFAULT: "#D4AF37", soft: "#E6C76A" },
      },
      fontFamily: { sans: ["var(--font-cairo)", "ui-sans-serif", "system-ui", "sans-serif"] },
      boxShadow: { luxe: "0 10px 40px rgba(0,0,0,0.25)" },
    },
  },
  plugins: [],
};
export default config;
