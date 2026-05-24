// src/components/home/CategoryGrid.tsx

import { useAppTheme } from "@/src/theme/theme";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { Text, TouchableOpacity, View } from "react-native";

type Category = {
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  label: string;
  iconColor?: string;
};

const CATEGORIES: Category[] = [
  { icon: "briefcase-outline", label: "Latest Jobs" },
  { icon: "clipboard-list-outline", label: "Admit Cards" },
  { icon: "check-all", label: "Results", iconColor: "#F97316" },
  { icon: "bell-ring-outline", label: "Alerts" },
];

type Props = { onPress?: (label: string) => void };

export default function CategoryGrid({ onPress }: Props) {
  const { colors, radius, spacing } = useAppTheme();

  return (
    <View className="flex-row flex-wrap gap-3 mb-5">
      {CATEGORIES.map((cat) => (
        <TouchableOpacity
          key={cat.label}
          onPress={() => onPress?.(cat.label)}
          activeOpacity={0.75}
          style={{
            flexBasis: "47%",
            backgroundColor: colors.elevatedCard,
            borderColor: colors.border,
            borderWidth: 1,
            borderRadius: radius.lg,
            paddingVertical: spacing.lg,
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
          }}
        >
          <MaterialCommunityIcons
            name={cat.icon}
            size={30}
            color={cat.iconColor ?? colors.primary}
          />
          <Text
            style={{ color: colors.foreground }}
            className="font-bold text-sm"
          >
            {cat.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}
