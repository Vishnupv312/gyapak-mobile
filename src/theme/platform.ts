// theme/platform.ts

import { Platform } from "react-native";

export const platformTheme = {
  drawerType: Platform.select({
    ios: "slide",
    android: "front",
    default: "front",
  }) as "slide" | "front" | "back" | "permanent",

  headerShadowVisible: Platform.OS === "ios",
};
