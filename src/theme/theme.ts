// theme/theme.ts

import { useColorScheme } from "nativewind";
import { darkColors, lightColors } from "./color";
import { platformTheme } from "./platform";

export const getTheme = (scheme: "light" | "dark") => {
  const colors = scheme === "dark" ? darkColors : lightColors;

  return {
    dark: scheme === "dark",

    colors,

    platform: platformTheme,

    spacing: {
      xs: 4,
      sm: 8,
      md: 16,
      lg: 24,
      xl: 32,
    },

    radius: {
      sm: 6,
      md: 12,
      lg: 20,
      xl: 28,
    },
  };
};

export const useAppTheme = () => {
  const { colorScheme } = useColorScheme();

  return getTheme(colorScheme === "dark" ? "dark" : "light");
};
