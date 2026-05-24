import React from "react";
import { View, Text } from "react-native";
import { SectionResponse } from "@/src/types/career.types";
import { useAppTheme } from "@/src/theme/theme";

export function HowToApplySection({ section }: { section: SectionResponse }) {
  const { colors } = useAppTheme();
  const data = section.data as { steps?: string[] };
  const steps = Array.isArray(data?.steps) ? data.steps : [];

  if (steps.length === 0) return null;

  return (
    <View
      className="rounded-2xl border p-5 shadow-sm mb-4"
      style={{
        borderColor: colors.border,
        backgroundColor: colors.card,
      }}
    >
      <Text
        className="mb-4 text-lg font-bold"
        style={{ color: colors.foreground }}
      >
        {section.label}
      </Text>
      <View className="gap-3">
        {steps.map((step, i) => (
          <View key={i} className="flex-row items-start gap-3">
            <View
              className="h-6 w-6 shrink-0 items-center justify-center rounded-full"
              style={{ backgroundColor: colors.elevatedCard }}
            >
              <Text
                className="text-xs font-bold"
                style={{ color: colors.primary }}
              >
                {i + 1}
              </Text>
            </View>
            <Text
              className="text-sm flex-1 leading-relaxed"
              style={{ color: colors.foreground }}
            >
              {step}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}
