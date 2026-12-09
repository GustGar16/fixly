import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // Colores de Zelanto (ver CLAUDE.md). El dorado y el azul claro nunca van en texto
      // pequeño sobre blanco; los botones azul claro llevan texto azul marino.
      colors: {
        zelanto: {
          navy: "#1F3A5F",
          blue: "#4DA3FF",
          gold: "#B8924A",
          ink: "#2B2B2B", // gris de texto de cuerpo
          mist: "#F5F7FA", // fondo suave para separar secciones
        },
      },
      fontFamily: {
        // Manrope (la del logotipo) para todo el sitio.
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      transitionTimingFunction: {
        // Curva suave y precisa para las microinteracciones.
        calm: "cubic-bezier(0.22, 1, 0.36, 1)",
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
    },
  },
  plugins: [],
};
export default config;
