import React from "react";
import { View, Text } from "react-native";
import { SectionResponse } from "@/src/types/career.types";
import { useAppTheme } from "@/src/theme/theme";

export function OverviewSection({ section }: { section: SectionResponse }) {
  const { colors } = useAppTheme();
  const data = section.data as { description?: string };

  if (!data?.description) return null;

  return (
    <View
      className="rounded-2xl border p-5 shadow-sm mb-4"
      style={{
        borderColor: colors.border,
        backgroundColor: colors.card,
      }}
    >
      <Text
        className="mb-3 text-lg font-bold"
        style={{ color: colors.foreground }}
      >
        {section.label}
      </Text>
      <Text
        className="text-sm leading-relaxed"
        style={{ color: colors.muted }}
      >
        {data.description}
      </Text>
    </View>
  );
}
