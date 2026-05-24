/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  presets: [require("nativewind/preset")],
  content: ["./src/App.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["GeistRegular"],
        medium: ["GeistMedium"],
        bold: ["GeistBold"],
        mono: ["GeistMono"],
        "hanken-grotesk": ["HankenGrotesk_400Regular"],
        "hanken-grotesk-bold": ["HankenGrotesk_700Bold"],
        inter: ["Inter_400Regular"],
        "inter-medium": ["Inter_500Medium"],
        "inter-bold": ["Inter_700Bold"],
        fraunces: ["Fraunces_400Regular"],
        "fraunces-bold": ["Fraunces_700Bold"],
      },
      // ✅ No colors here — all colors go through usePalette
      borderRadius: {
        xs: "6px",
        sm: "10px",
        md: "14px",
        lg: "20px",
        xl: "28px",
      },
      spacing: {
        xs: "4px",
        sm: "8px",
        md: "16px",
        lg: "24px",
        xl: "32px",
        "2xl": "48px",
      },
    },
  },
  plugins: [],
};
