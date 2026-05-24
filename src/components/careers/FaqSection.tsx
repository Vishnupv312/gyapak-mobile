import React, { useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { useAppTheme } from "@/src/theme/theme";

export interface FaqResponse {
  _id: string;
  question: string;
  answer: string;
  order: number;
}

interface Props {
  faqs: FaqResponse[];
}

export default function FaqSection({ faqs }: Props) {
  const { colors } = useAppTheme();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  if (!faqs || faqs.length === 0) return null;

  const sorted = [...faqs].sort((a, b) => a.order - b.order);

  return (
    <View
      className="rounded-2xl border p-5 shadow-sm mb-4"
      style={{
        borderColor: colors.border,
        backgroundColor: colors.card,
      }}
    >
      <View className="mb-4 flex-row items-center gap-2">
        <MaterialCommunityIcons name="help-circle-outline" size={18} color={colors.primary} />
        <Text className="text-lg font-bold" style={{ color: colors.foreground }}>
          Frequently Asked Questions
        </Text>
      </View>

      <View className="gap-2">
        {sorted.map((faq, i) => {
          const isOpen = openIndex === i;
          return (
            <View
              key={faq._id}
              className="overflow-hidden rounded-xl border"
              style={{ borderColor: colors.border }}
            >
              <TouchableOpacity
                onPress={() => setOpenIndex(isOpen ? null : i)}
                activeOpacity={0.7}
                className="flex-row items-center justify-between gap-4 px-4 py-3.5"
                style={{ backgroundColor: colors.elevatedCard }}
              >
                <Text
                  className="text-sm font-semibold flex-1 pr-2"
                  style={{ color: colors.primary }}
                >
                  Q: {faq.question}
                </Text>
                <View
                  style={{
                    transform: [{ rotate: isOpen ? "180deg" : "0deg" }],
                  }}
                >
                  <MaterialCommunityIcons name="chevron-down" size={16} color={colors.muted} />
                </View>
              </TouchableOpacity>

              {isOpen && (
                <View
                  className="border-t px-4 py-3"
                  style={{
                    borderTopColor: colors.border,
                    backgroundColor: colors.background,
                  }}
                >
                  <Text className="text-sm leading-relaxed" style={{ color: colors.foreground }}>
                    A: {faq.answer}
                  </Text>
                </View>
              )}
            </View>
          );
        })}
      </View>
    </View>
  );
}
