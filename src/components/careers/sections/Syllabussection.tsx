import React, { useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { SectionResponse } from "@/src/types/career.types";
import { useAppTheme } from "@/src/theme/theme";

export function SyllabusSection({ section }: { section: SectionResponse }) {
  const { colors } = useAppTheme();

  const data = section.data as {
    subjects?: string[];
    tiers?: { name: string; subjects: { name: string; topics?: string[] }[] }[];
    [key: string]: unknown;
  };

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  // Support flat subjects list OR tiered structure
  const items: { name: string; topics?: string[] }[] = data.subjects
    ? data.subjects.map((s) => ({ name: s }))
    : (data.tiers?.flatMap((t) => t.subjects) ?? []);

  return (
    <View
      style={{ borderColor: colors.border, backgroundColor: colors.card }}
      className="rounded-2xl border p-6 shadow-sm mb-4"
    >
      {/* Section Header */}
      <View className="mb-4 flex-row items-center gap-2">
        <MaterialCommunityIcons
          name="book-open-variant-outline"
          size={18}
          color={colors.primary}
        />
        <Text style={{ color: colors.foreground }} className="text-lg font-bold">
          {section.label}
        </Text>
      </View>

      {/* Accordion Items Container */}
      <View className="gap-2">
        {items.map((subject, i) => {
          const isOpen = openIndex === i;

          return (
            <View
              key={i}
              className="overflow-hidden rounded-xl border"
              style={{ borderColor: colors.border }}
            >
              {/* Accordion Trigger Button */}
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => setOpenIndex(isOpen ? null : i)}
                className="w-full flex-row items-center justify-between px-4 py-3"
                style={{ backgroundColor: colors.elevatedCard }}
              >
                <Text
                  style={{ color: colors.foreground }}
                  className="text-sm font-semibold flex-1 pr-2"
                >
                  {subject.name}
                </Text>

                <View
                  style={{
                    transform: [{ rotate: isOpen ? "180deg" : "0deg" }],
                  }}
                >
                  <MaterialCommunityIcons
                    name="chevron-down"
                    size={16}
                    color={colors.muted}
                  />
                </View>
              </TouchableOpacity>

              {/* Accordion Content Panel */}
              {isOpen && (
                <View
                  className="border-t px-4 py-3"
                  style={{
                    borderTopColor: colors.border,
                    backgroundColor: colors.background,
                  }}
                >
                  {subject.topics && subject.topics.length > 0 ? (
                    <View className="gap-2">
                      {subject.topics.map((topic, j) => (
                        <View
                          key={j}
                          className="flex-row items-start gap-2.5 py-0.5"
                        >
                          {/* Bullet indicator */}
                          <View
                            className="h-1.5 w-1.5 rounded-full mt-[7px] shrink-0"
                            style={{ backgroundColor: colors.primary }}
                          />
                          <Text
                            className="text-sm leading-relaxed flex-1"
                            style={{ color: colors.muted }}
                          >
                            {topic}
                          </Text>
                        </View>
                      ))}
                    </View>
                  ) : (
                    /* Fallback when no topics exist */
                    <Text className="text-sm italic" style={{ color: colors.muted }}>
                      Topics will be announced with official notification.
                    </Text>
                  )}
                </View>
              )}
            </View>
          );
        })}
      </View>
    </View>
  );
}
