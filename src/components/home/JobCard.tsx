// src/components/home/JobCard.tsx

import { useAppTheme } from "@/src/theme/theme";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { Text, TouchableOpacity, View } from "react-native";

export type QuotaItem = { label: string; value: string };

export type Job = {
  id: number;
  org: string;
  title: string;
  posts: string;
  date: string;
  isNew?: boolean;
  quota: QuotaItem[];
  fee: string;
};

type Props = { job: Job; onPress?: () => void };

export default function JobCard({ job, onPress }: Props) {
  const { colors, spacing } = useAppTheme();
  return (
    <View
      style={{
        backgroundColor: colors.elevatedCard,
        borderColor: colors.border,
      }}
      className=" border rounded-xl p-4 mb-4"
    >
      {/* Header row */}
      <View className="flex-row items-start justify-between mb-3">
        <View className="flex-row items-center gap-3 flex-1 mr-2">
          {/* Org logo placeholder */}
          <View
            style={{
              backgroundColor: colors.background,
              borderColor: colors.border,
            }}
            className="w-11 h-11  rounded-lg items-center justify-center border border-border"
          >
            <MaterialCommunityIcons
              name="briefcase-outline"
              size={20}
              color="#60A5FA"
            />
          </View>

          <View className="flex-1">
            <Text
              style={{ color: colors.muted }}
              className=" text-xs mb-0.5"
              numberOfLines={1}
            >
              {job.org}
            </Text>
            <Text
              style={{ color: colors.foreground }}
              className="font-bold text-[15px] leading-snug"
              numberOfLines={2}
            >
              {job.title}
            </Text>
          </View>
        </View>

        {job.isNew && (
          <View
            style={{ backgroundColor: colors.foreground }}
            className="rounded px-2 py-0.5 mt-0.5"
          >
            <Text
              style={{ color: colors.background }}
              className="text-[10px] font-bold tracking-wider"
            >
              NEW
            </Text>
          </View>
        )}
      </View>

      {/* Posts & Date */}
      <View className="flex-row gap-5 mb-3">
        <View className="flex-row items-center gap-1.5">
          <MaterialCommunityIcons
            name="account-group-outline"
            size={15}
            color="#9CA3AF"
          />
          <Text style={{ color: colors.muted }} className=" text-sm">
            {job.posts}
          </Text>
        </View>

        <View className="flex-row items-center gap-1.5">
          <MaterialCommunityIcons
            name="calendar-month-outline"
            size={15}
            color="#F97316"
          />
          <Text className="text-sm">{job.date}</Text>
        </View>
      </View>

      {/* Divider */}
      <View className="h-px bg-border mb-3" />

      {/* Quota row */}
      <View className="flex-row flex-wrap gap-x-4 gap-y-1 mb-1.5">
        {job.quota.map((q) => (
          <Text
            key={q.label}
            style={{ color: colors.foreground }}
            className=" text-sm"
          >
            <Text style={{ color: colors.muted }}>{q.label}: </Text>
            {q.value}
          </Text>
        ))}
      </View>

      <Text style={{ color: colors.muted }} className="text-sm mb-4">
        Fee: {job.fee}
      </Text>

      {/* CTA */}
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.85}
        style={{ backgroundColor: colors.primary }}
        className=" rounded-full py-3.5 items-center"
      >
        <Text className="text-white font-bold text-[15px]">View Details →</Text>
      </TouchableOpacity>
    </View>
  );
}
