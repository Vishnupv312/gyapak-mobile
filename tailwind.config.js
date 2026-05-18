/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  presets: [require("nativewind/preset")],
  content: ["./src/App.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],

  theme: {
    extend: {
      colors: {
        background: "rgb(var(--background) / <alpha-value>)",

        card: "rgb(var(--card) / <alpha-value>)",

        foreground: "rgb(var(--foreground) / <alpha-value>)",

        muted: "rgb(var(--muted) / <alpha-value>)",

        primary: "rgb(var(--primary) / <alpha-value>)",

        success: "rgb(var(--success) / <alpha-value>)",

        destructive: "rgb(var(--destructive) / <alpha-value>)",

        input: "rgb(var(--input) / <alpha-value>)",

        border: "rgb(var(--border) / <alpha-value>)",

        ring: "rgb(var(--ring) / <alpha-value>)",
      },

      borderRadius: {
        xs: "6px",
        sm: "10px",
        md: "14px",
        lg: "20px",
        xl: "28px",
      },

      boxShadow: {
        card: "0 4px 20px rgba(0,0,0,0.05)",
      },
    },
  },

  plugins: [],
};
