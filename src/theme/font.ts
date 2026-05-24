// src/theme/fonts.ts

import { useFonts } from "expo-font";

import {
    HankenGrotesk_400Regular,
    HankenGrotesk_700Bold,
} from "@expo-google-fonts/hanken-grotesk";
import {
    Inter_400Regular,
    Inter_500Medium,
    Inter_700Bold,
} from "@expo-google-fonts/inter";

import {
    Fraunces_400Regular,
    Fraunces_700Bold,
} from "@expo-google-fonts/fraunces";

export const useAppFonts = () => {
  return useFonts({
    // Geist
    GeistRegular: require("../../assets/fonts/Geist/Geist-Regular.ttf"),
    GeistMedium: require("../../assets/fonts/Geist/Geist-Medium.ttf"),
    GeistBold: require("../../assets/fonts/Geist/Geist-Bold.ttf"),

    // Geist Mono
    GeistMono: require("../../assets/fonts/Geist-mono/GeistMono-Regular.ttf"),

    // Inter
    Inter_400Regular,
    Inter_500Medium,
    Inter_700Bold,

    // Hanken Grotesk
    HankenGrotesk_700Bold,
    HankenGrotesk_400Regular,

    // Fraunces
    Fraunces_400Regular,
    Fraunces_700Bold,
  });
};
