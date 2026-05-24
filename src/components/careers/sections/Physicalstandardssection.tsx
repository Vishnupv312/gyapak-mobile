import React from "react";
import { View, Text, ScrollView } from "react-native";
import { SectionResponse } from "@/src/types/career.types";
import { useAppTheme } from "@/src/theme/theme";

export function PhysicalStandardsSection({ section }: { section: SectionResponse }) {
  const { colors } = useAppTheme();
  
  const data = section.data as {
    type: "table";
    description?: string;
    columns: string[];
    rows: Record<string, string>[];
  };

  if (!data?.columns?.length || !data?.rows?.length) return null;

  return (
    <View
      className="rounded-2xl border p-5 shadow-sm mb-4"
      style={{
        borderColor: colors.border,
        backgroundColor: colors.card,
      }}
    >
      <Text
        className="mb-1 text-lg font-bold"
        style={{ color: colors.foreground }}
      >
        {section.label}
      </Text>
      {data.description && (
        <Text
          className="mb-4 text-sm"
          style={{ color: colors.muted }}
        >
          {data.description}
        </Text>
      )}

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
                      className="text-sm font-medium"
                      style={{ color: colors.foreground }}
                    >
                      {row[col] ?? "—"}
                    </Text>
                  </View>
                ))}
              </View>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
}
