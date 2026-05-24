import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { useAppTheme } from "@/src/theme/theme";
import { formatDate } from "@/src/service/career.service";

type Suggestion = {
  notificationId: string;
  slug: string;
  title: string;
  notificationType: string;
  orgId: string;
  orgName: string;
  bannerImage: string;
  qualification: string;
  score: number;
  matchedOn: string[];
  publishedAt: string;
  viewCount: number;
  description: string;
};

type Props = {
  suggestions: Suggestion[];
  slug: string;
  onSelectSuggestion?: (slug: string) => void;
};

export default function SuggestionsGrid({ suggestions, slug, onSelectSuggestion }: Props) {
  const { colors } = useAppTheme();

  if (!suggestions || suggestions.length === 0) return null;

  return (
    <View className="mt-8 mb-4">
      {/* Heading */}
      <View className="mb-4 flex-row items-center gap-3">
        <Text className="text-lg font-bold" style={{ color: colors.foreground }}>
          More suggestions for you
        </Text>
        <View className="flex-1 h-[1px]" style={{ backgroundColor: colors.border }} />
      </View>

      {/* Grid List */}
      <View className="gap-4">
        {suggestions.map((s) => (
          <TouchableOpacity
            key={s.notificationId}
            activeOpacity={0.8}
            onPress={() => onSelectSuggestion?.(s.slug)}
            className="rounded-2xl border p-5 shadow-sm"
            style={{
              borderColor: colors.border,
              backgroundColor: colors.card,
            }}
          >
            {/* Header / Date */}
            <View className="flex-row items-center justify-between mb-2">
              <Text className="text-[10px]" style={{ color: colors.muted }}>
                {formatDate(s.publishedAt)}
              </Text>
              <View className="flex-row items-center gap-1">
                <MaterialCommunityIcons name="eye-outline" size={12} color={colors.muted} />
                <Text className="text-[10px]" style={{ color: colors.muted }}>
                  {s.viewCount} views
                </Text>
              </View>
            </View>

            {/* Title */}
            <Text
              className="text-sm font-bold leading-snug mb-1"
              numberOfLines={2}
              style={{ color: colors.foreground }}
            >
              {s.title}
            </Text>

            {/* Org Name */}
            <Text className="text-xs font-semibold mb-2" style={{ color: colors.primary }}>
              {s.orgName}
            </Text>

            {/* Qualification */}
            {s.qualification ? (
              <Text
                className="text-xs leading-normal mb-3"
                numberOfLines={2}
                style={{ color: colors.muted }}
              >
                <Text className="font-semibold" style={{ color: colors.foreground }}>
                  Qualification:{" "}
                </Text>
                {s.qualification}
              </Text>
            ) : null}

            {/* Divider */}
            <View className="h-[1px] mb-3" style={{ backgroundColor: colors.border }} />

            {/* View details */}
            <View className="flex-row items-center justify-between">
              <Text className="text-xs font-bold" style={{ color: colors.primary }}>
                View details
              </Text>
              <MaterialCommunityIcons name="arrow-right" size={14} color={colors.primary} />
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}
