// app/(root)/(tabs)/index.tsx
import { Platform, Text, View } from "react-native";
export default function Home() {
  return (
    <>
      <View className="flex-1 ">
        <Text className="text-black dark:text-white font-normal">
          Platform: {Platform.OS}
        </Text>
        <Text className="text-black font-normal">
          Version: {Platform.Version}
        </Text>
      </View>
    </>
  );
}
