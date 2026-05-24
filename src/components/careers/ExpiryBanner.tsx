import React from "react";
import { View, Text } from "react-native";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { useAppTheme } from "@/src/theme/theme";

export default function ExpiryBanner() {
  const { colors } = useAppTheme();

  return (
    <View
      className="mb-4 rounded-2xl border p-4 shadow-sm"
      style={{
        borderColor: "#fef08a", // border-yellow-200
        backgroundColor: "#fefce8", // bg-yellow-50
      }}
    >
      <View className="flex-row items-start">
        <View className="mt-0.5 mr-3">
          <MaterialCommunityIcons
            name="alert-circle-outline"
            size={22}
            color="#a16207" // text-yellow-700
          />
        </View>
        <View className="flex-1">
          <Text
            className="text-sm font-semibold leading-relaxed"
            style={{ color: "#854d0e" }} // text-yellow-800
          >
            Registration Window Closed for This Notification - Stay updated on
            upcoming government job notifications.
          </Text>
        </View>
      </View>
    </View>
  );
}
