/** @type {import('tailwindcss').Config} */
const defaultTheme = require("tailwindcss/defaultTheme");

// Tokens del brand kit de Armadores Montevideo (theme/tokens.json).
const brand = "#192C3D"; // azul marino: marca, texto y fondos oscuros
const accent = "#F59E0B"; // ámbar: énfasis. Encima va texto azul marino, no blanco

module.exports = {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: brand, light: "#263B4D" },
        // `dark` es el ámbar con contraste suficiente para texto sobre fondo claro.
        accent: { DEFAULT: accent, dark: "#B45309" },
        canvas: "#F5F5F4",
      },
      fontFamily: {
        sans: ["Manrope Variable", "Manrope", ...defaultTheme.fontFamily.sans],
      },
      borderRadius: {
        lg: "10px",
      },
      typography: {
        DEFAULT: {
          css: {
            "--tw-prose-body": "#334155",
            "--tw-prose-headings": brand,
            "--tw-prose-bold": brand,
            "--tw-prose-links": brand,
            "--tw-prose-bullets": accent,
            "--tw-prose-counters": "#B45309",
            "h1, h2": { fontWeight: "800" },
            a: {
              textDecorationColor: accent,
              textDecorationThickness: "2px",
              textUnderlineOffset: "4px",
              fontWeight: "600",
            },
          },
        },
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
