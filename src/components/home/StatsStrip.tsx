// src/components/home/StatsStrip.tsx

import { Text, View } from "react-native";

type Stat = { value: string; label: string; valueColor?: string };

const STATS: Stat[] = [
  { value: "142", label: "Active Jobs" },
  { value: "28",  label: "New Today",  valueColor: "#60A5FA" },
  { value: "5",   label: "Closing",    valueColor: "#F97316" },
];

export default function StatsStrip() {
  return (
    <View
      className="rounded-xl px-4 py-4 flex-row items-center justify-between mb-5"
      style={{ backgroundColor: "#1E3A8A" }}
    >
      {STATS.map((stat, i) => (
        <View key={stat.label} className="flex-row items-center flex-1">
          {/* Divider before 2nd and 3rd item */}
          {i > 0 && (
            <View
              className="w-px self-stretch mx-3"
              style={{ backgroundColor: "rgba(255,255,255,0.15)" }}
            />
          )}

          <View className="items-center flex-1">
            <Text
              className="text-2xl font-bold"
              style={{ color: stat.valueColor ?? "#F9FAFB" }}
            >
              {stat.value}
            </Text>
            <Text className="text-muted text-xs mt-0.5">{stat.label}</Text>
          </View>
        </View>
      ))}
    </View>
  );
}
