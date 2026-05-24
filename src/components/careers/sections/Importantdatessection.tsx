import React from "react";
import { View, Text, ScrollView } from "react-native";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { SectionResponse } from "@/src/types/career.types";
import { useAppTheme } from "@/src/theme/theme";

export function ImportantDatesSection({ section }: { section: SectionResponse }) {
  const { colors } = useAppTheme();

  const data = section.data as {
    type: "table";
    columns: string[];
    rows: Record<string, string>[];
  };

  if (!data?.columns?.length || !data?.rows?.length) return null;

  const labelCol = data.columns[0];
  const dateCol = data.columns[data.columns.length - 1];

  const isDeadlineRow = (row: Record<string, string>) => {
    const label = (row[labelCol] ?? "").toLowerCase();
    return (
      label.includes("last") ||
      label.includes("deadline") ||
      label.includes("end") ||
      label.includes("close") ||
      label.includes("final")
    );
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
          name="calendar-month-outline"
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

      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View>
          {/* Table Header */}
          <View
            className="flex-row rounded-xl px-1 py-3"
            style={{ backgroundColor: colors.elevatedCard }}
          >
            {data.columns.map((col, colIdx) => (
              <View
                key={col}
                className="min-w-[140px] justify-center"
                style={{
                  paddingLeft: colIdx === 0 ? 16 : 12,
                  paddingRight: colIdx === data.columns.length - 1 ? 16 : 12,
                }}
              >
                <Text
                  className="text-xs font-semibold uppercase tracking-wider"
                  style={{ color: colors.muted }}
                >
                  {col}
                </Text>
              </View>
            ))}
          </View>

          {/* Table Body */}
          {data.rows.map((row, i) => {
            const deadline = isDeadlineRow(row);
            const isLast = i === data.rows.length - 1;

            return (
              <View
                key={i}
                className="flex-row py-3"
                style={{
                  borderBottomWidth: isLast ? 0 : 1,
                  borderBottomColor: colors.border,
                }}
              >
                {data.columns.map((col, colIdx) => {
                  const isDateCol = col === dateCol;
                  let textColor = colors.foreground;

                  if (isDateCol && deadline) {
                    textColor = colors.destructive; // Rose highlight
                  } else if (isDateCol) {
                    textColor = colors.foreground;
                  } else {
                    textColor = colors.muted;
                  }

                  return (
                    <View
                      key={col}
                      className="min-w-[140px] justify-center"
                      style={{
                        paddingLeft: colIdx === 0 ? 16 : 12,
                        paddingRight: colIdx === data.columns.length - 1 ? 16 : 12,
                      }}
                    >
                      <Text
                        className="text-sm font-medium"
                        style={{ color: textColor }}
                      >
                        {row[col] ?? "—"}
                      </Text>
                    </View>
                  );
                })}
              </View>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
}
