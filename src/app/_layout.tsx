// app/_layout.tsx
import QueryProvider from "@/src/providers/QueryProvider";
import { useAppTheme } from "@/src/theme/theme";
import { Slot } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useColorScheme } from "nativewind";
import { Text, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import "../../global.css";
import { useAppFonts } from "../theme/font";

// Set default font family globally for all Text and TextInput components
const CustomText = Text as any;
CustomText.defaultProps = CustomText.defaultProps || {};
CustomText.defaultProps.style = [
  { fontFamily: "GeistRegular" },
  CustomText.defaultProps.style,
];

const CustomTextInput = TextInput as any;
CustomTextInput.defaultProps = CustomTextInput.defaultProps || {};
CustomTextInput.defaultProps.style = [
  { fontFamily: "GeistRegular" },
  CustomTextInput.defaultProps.style,
];

export default function RootLayout() {
  const { colorScheme } = useColorScheme();
  const [loaded] = useAppFonts();
  const theme = useAppTheme();

  if (!loaded) return null;

  return (
    <QueryProvider>
      <SafeAreaView
        className="flex-1"
        style={{ backgroundColor: theme.colors.background }}
      >
        <StatusBar
          style={colorScheme === "dark" ? "light" : "dark"}
          backgroundColor={theme.colors.background}
        />
        <Slot />
      </SafeAreaView>
    </QueryProvider>
  );
}
