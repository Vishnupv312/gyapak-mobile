// app/(root)/(tabs)/_layout.tsx

import TabsComponent from "@/src/components/shared/TabsComponent";

import { View, useColorScheme } from "react-native";
export default function TabLayout() {
  const colorSchema = useColorScheme();

  return (
    <View style={{ flex: 1, borderTopWidth: 1 }}>
      <TabsComponent />
    </View>
  );
}
