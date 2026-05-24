import React from "react";
import { View, Text, ScrollView } from "react-native";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { SectionResponse } from "@/src/types/career.types";
import { useAppTheme } from "@/src/theme/theme";

export function VacancyTableSection({ section }: { section: SectionResponse }) {
  const { colors } = useAppTheme();

  const data = section.data as {
    type: "table";
    columns: string[];
    rows: Record<string, string | number>[];
  };

  if (!data?.columns?.length || !data?.rows?.length) return null;

  const formatCell = (val: string | number | undefined | null): string => {
    if (val === 0) return "NOT DISCLOSED";
    if (val === null || val === undefined) return "—";
    return String(val);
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
          name="account-group-outline"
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
                className="min-w-[120px] justify-center"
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
                  const isTotal = col === "Total" || String(row[data.columns[0]]).toLowerCase() === "total";
                  const isFirstCol = col === data.columns[0];

                  let textColor = colors.muted;
                  if (isTotal) {
                    textColor = colors.primary;
                  } else if (isFirstCol) {
                    textColor = colors.foreground;
                  }

                  return (
                    <View
                      key={col}
                      className="min-w-[120px] justify-center"
                      style={{
                        paddingLeft: colIdx === 0 ? 16 : 12,
                        paddingRight: colIdx === data.columns.length - 1 ? 16 : 12,
                      }}
                    >
                      <Text
                        className={
                          isTotal
                            ? "text-sm font-bold"
                            : isFirstCol
                              ? "text-sm font-semibold"
                              : "text-sm"
                        }
                        style={{ color: textColor }}
                      >
                        {formatCell(row[col])}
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
