import React from "react";
import { View, Text } from "react-native";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { SectionResponse } from "@/src/types/career.types";
import { useAppTheme } from "@/src/theme/theme";

export function EligibilitySection({ section }: { section: SectionResponse }) {
  const { colors } = useAppTheme();

  const data = section.data as {
    education?: string;
    ageLimit?: { min: number; max: number };
    [key: string]: unknown;
  };

  return (
    <View
      className="rounded-2xl border p-5 shadow-sm mb-4"
      style={{
        borderColor: colors.border,
        backgroundColor: colors.card,
      }}
    >
      <View className="mb-4 flex-row items-center gap-2">
        <MaterialCommunityIcons
          name="school-outline"
          size={18}
          color={colors.primary}
        />
        <Text
          className="text-lg font-bold"
          style={{ color: colors.foreground }}
        >
          {section.label}
        </Text>
      </View>

      <View className="gap-3">
        {data.education && (
          <View
            className="flex-row items-start gap-3 rounded-xl p-4"
            style={{ backgroundColor: colors.elevatedCard }}
          >
            <MaterialCommunityIcons
              name="check-circle-outline"
              size={18}
              color={colors.success}
              className="mt-0.5"
            />
            <View className="flex-1">
              <Text
                className="text-xs font-semibold uppercase tracking-wide"
                style={{ color: colors.muted }}
              >
                Educational Qualification
              </Text>
              <Text
                className="mt-1 text-sm font-medium"
                style={{ color: colors.foreground }}
              >
                {data.education}
              </Text>
            </View>
          </View>
        )}

        {data.ageLimit && (
          <View
            className="flex-row items-start gap-3 rounded-xl p-4"
            style={{ backgroundColor: colors.elevatedCard }}
          >
            <MaterialCommunityIcons
              name="check-circle-outline"
              size={18}
              color={colors.success}
              className="mt-0.5"
            />
            <View className="flex-1">
              <Text
                className="text-xs font-semibold uppercase tracking-wide"
                style={{ color: colors.muted }}
              >
                Age Limit
              </Text>
              <Text
                className="mt-1 text-sm font-medium"
                style={{ color: colors.foreground }}
              >
                {data.ageLimit.min} – {data.ageLimit.max} Years
              </Text>
            </View>
          </View>
        )}

        {/* Dynamic Fields */}
        {Object.entries(data)
          .filter(([k]) => k !== "education" && k !== "ageLimit" && k !== "type")
          .map(([key, val]) => (
            <View
              key={key}
              className="flex-row items-start gap-3 rounded-xl p-4"
              style={{ backgroundColor: colors.elevatedCard }}
            >
              <MaterialCommunityIcons
                name="check-circle-outline"
                size={18}
                color={colors.success}
                className="mt-0.5"
              />
              <View className="flex-1">
                <Text
                  className="text-xs font-semibold uppercase tracking-wide"
                  style={{ color: colors.muted }}
                >
                  {key.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())}
                </Text>
                <Text
                  className="mt-1 text-sm font-medium"
                  style={{ color: colors.foreground }}
                >
                  {val === null
                    ? "NOT DISCLOSED"
                    : typeof val === "object"
                      ? JSON.stringify(val)
                      : typeof val === "number" && val === 0
                        ? "NOT DISCLOSED"
                        : String(val)}
                </Text>
              </View>
            </View>
          ))}
      </View>
    </View>
  );
}
