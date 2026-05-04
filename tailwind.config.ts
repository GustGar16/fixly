import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#1F3A5F",
          accent: "#4DA3FF",
          dark: "#2B2B2B",
          bg: "#F8F9FB",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      container: {
        center: true,
        padding: {
          DEFAULT: "1.25rem",
          sm: "1.5rem",
          lg: "2rem",
        },
        screens: {
          sm: "640px",
          md: "768px",
          lg: "1024px",
          xl: "1200px",
          "2xl": "1280px",
        },
      },
      boxShadow: {
        soft: "0 10px 30px -12px rgba(31, 58, 95, 0.15)",
        card: "0 8px 24px -10px rgba(31, 58, 95, 0.18)",
      },
      backgroundImage: {
        "hero-gradient":
          "linear-gradient(135deg, rgba(31,58,95,0.92) 0%, rgba(31,58,95,0.78) 60%, rgba(77,163,255,0.55) 100%)",
      },
    },
  },
  plugins: [],
};
export default config;
