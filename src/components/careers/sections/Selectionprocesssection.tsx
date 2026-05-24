import React from "react";
import { View, Text } from "react-native";
import { SectionResponse } from "@/src/types/career.types";
import { useAppTheme } from "@/src/theme/theme";

export function SelectionProcessSection({ section }: { section: SectionResponse }) {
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
      <View className="relative">
        {steps.map((step, i) => (
          <View key={i} className="flex-row gap-4">
            <View className="items-center">
              <View
                className="h-8 w-8 shrink-0 items-center justify-center rounded-full"
                style={{ backgroundColor: colors.primary }}
              >
                <Text className="text-xs font-bold text-white">
                  {i + 1}
                </Text>
              </View>
              {i < steps.length - 1 && (
                <View
                  className="mt-1 w-0.5 flex-1 min-h-[24px]"
                  style={{ backgroundColor: colors.border }}
                />
              )}
            </View>
            <View className="pb-4 flex-1 justify-center">
              <Text
                className="text-sm font-semibold leading-relaxed"
                style={{ color: colors.foreground }}
              >
                {step}
              </Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}
