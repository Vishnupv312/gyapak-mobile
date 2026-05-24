import React from "react";
import { View, Text, Image, TouchableOpacity, Linking } from "react-native";
import { useRouter } from "expo-router";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";

import { useAppTheme } from "@/src/theme/theme";
import { downloadFile } from "@/src/lib/downloadfile";
import {
  getTypeColor,
  normalizeNotification,
  TYPE_LABEL,
} from "@/src/lib/notification.helper";
import { SlugTypeNotificationResponse } from "@/src/types/career.types";

interface Props {
  notification: SlugTypeNotificationResponse;
}

const BADGE_CONFIG = {
  trending: {
    icon: "fire",
    label: "Trending",
    className:
      "bg-orange-50 text-orange-700 border border-orange-200 dark:bg-orange-900/30 dark:text-orange-400 dark:border-orange-700",
  },
  new: {
    icon: "star-four-points-small",
    label: "New",
    className:
      "bg-blue-50 text-blue-700 border border-blue-200 dark:bg-blue-900/30 dark:text-blue-400 dark:border-blue-700",
  },
  verified: {
    icon: "atom",
    label: "Verified",
    className:
      "bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-400 dark:border-emerald-700",
  },
} as const;

const NotificationHero = ({ notification }: Props) => {
  const router = useRouter();
  const { colors } = useAppTheme();
  const { orgId, meta, links, notificationType } = notification;
  const norm = normalizeNotification(notification);
  const notificationColor = getTypeColor(notificationType);
  const typeLabel = TYPE_LABEL[notificationType] ?? "Notification";

  return (
    <View
      style={{ borderColor: colors.border, backgroundColor: colors.card }}
      className="rounded-3xl border p-5 mb-4 shadow-sm"
    >
      {/* Badges Pill Row */}
      <View className="flex-row flex-wrap items-center gap-2 mb-4">
        <View
          style={{ borderColor: colors.border, backgroundColor: colors.elevatedCard }}
          className="rounded-full border px-3 py-1 flex-row items-center justify-center"
        >
          <Text
            style={{ color: colors.foreground }}
            className="text-[10px] font-bold uppercase tracking-wide"
          >
            {typeLabel}
          </Text>
        </View>

        {meta.badges.map((b) => {
          const cfg = BADGE_CONFIG[b as keyof typeof BADGE_CONFIG];
          if (!cfg) return null;
          const Icon = cfg.icon;
          return (
            <View
              key={b}
              className={`flex-row items-center gap-1 rounded-full px-3 py-1 ${cfg.className}`}
            >
              <MaterialCommunityIcons name={Icon} size={11} />
              <Text className="text-[10px] font-bold uppercase tracking-wide">
                {cfg.label}
              </Text>
            </View>
          );
        })}
      </View>

      {/* Org Logo & Main Title Row */}
      <View className="flex-row gap-4 items-start">
        <View
          style={{ borderColor: colors.border, backgroundColor: "#FFFFFF" }}
          className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border"
        >
          <Image
            source={{ uri: orgId?.logo }}
            alt={`${orgId?.name} logo`}
            className="h-12 w-12"
            resizeMode="contain"
          />
        </View>
        <View className="flex-1">
          <Text
            style={{ color: colors.foreground }}
            className="font-bold leading-tight text-[17px]"
            numberOfLines={3}
          >
            {meta.title}
          </Text>
          <Text style={{ color: colors.muted }} className="mt-1 text-xs font-semibold leading-snug">
            {orgId?.name} ({orgId?.abbreviation})
            {norm.subTitle ? ` — ${norm.subTitle}` : ""}
          </Text>
        </View>
      </View>

      {/* Key stats strip — only renders present stats */}
      <View className="mt-5 flex-row flex-wrap gap-x-6 gap-y-3">
        {norm.primaryStat && (
          <View className="min-w-[100px]">
            <Text
              style={{ color: colors.muted }}
              className="text-[10px] font-bold uppercase tracking-wide"
            >
              {norm.primaryStat.label}
            </Text>
            <Text
              className={`mt-0.5 text-sm font-bold ${notificationColor.text}`}
            >
              {norm.primaryStat.value}
            </Text>
          </View>
        )}
        {norm.secondaryStat && (
          <View className="min-w-[100px]">
            <Text
              style={{ color: colors.muted }}
              className="text-[10px] font-bold uppercase tracking-wide"
            >
              {norm.secondaryStat.label}
            </Text>
            <Text
              style={{ color: colors.foreground }}
              className="mt-0.5 text-sm font-bold"
            >
              {norm.secondaryStat.value}
            </Text>
          </View>
        )}
        {norm.deadlineDate && (
          <View className="min-w-[100px]">
            <Text
              style={{ color: colors.muted }}
              className="text-[10px] font-bold uppercase tracking-wide"
            >
              {norm.deadlineLabel ?? "Deadline"}
            </Text>
            <Text
              style={{ color: colors.destructive }}
              className="mt-0.5 text-sm font-bold"
            >
              {norm.deadlineDate}
            </Text>
          </View>
        )}

        <View className="min-w-[100px]">
          <Text
            style={{ color: colors.muted }}
            className="text-[10px] font-bold uppercase tracking-wide"
          >
            Number of Views
          </Text>
          <Text
            style={{ color: colors.muted }}
            className="mt-0.5 text-sm font-bold"
          >
            {notification.viewCount}{" "}
            <Text className="font-normal" style={{ color: colors.muted }}>
              views
            </Text>
          </Text>
        </View>
      </View>

      {/* Posted By Information */}
      {notification.createdBy && (
        <View className="mt-4 flex-row">
          <TouchableOpacity
            onPress={() => {}}
            activeOpacity={0.7}
            style={{ borderColor: colors.border, backgroundColor: colors.elevatedCard }}
            className="flex-row items-center gap-2 rounded-full border px-3 py-1.5"
          >
            <FontAwesome5 name="user" size={11} color={colors.muted} />
            <Text className="text-xs" style={{ color: colors.muted }}>Posted by</Text>
            <Text className="text-xs font-bold" style={{ color: colors.foreground }}>
              {notification.createdBy.name}
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {/* CTA buttons */}
      <View className="mt-6 flex-row gap-3 flex-wrap items-center">
        {norm.ctaUrl &&
          norm.ctaLabel &&
          (notification.isExpired ? (
            <View
              style={{ backgroundColor: colors.elevatedCard }}
              className="rounded-xl px-5 py-3 items-center justify-center opacity-50 flex-1 min-w-[140px]"
            >
              <Text
                style={{ color: colors.muted }}
                className="text-sm font-semibold"
              >
                {norm.ctaLabel}
              </Text>
            </View>
          ) : (
            <TouchableOpacity
              onPress={() => {
                router.push("/(auth)/sign-in");
              }}
              style={{ backgroundColor: colors.primary }}
              className="rounded-xl px-5 py-3 items-center justify-center flex-1 min-w-[140px]"
            >
              <Text
                className="text-white text-sm font-bold"
              >
                {norm.ctaLabel}
              </Text>
            </TouchableOpacity>
          ))}
        
        {norm.downloadUrl && norm.downloadLabel && (
          <TouchableOpacity
            onPress={() => downloadFile()}
            style={{ borderColor: colors.border, backgroundColor: colors.background }}
            className="flex-row items-center justify-center gap-2 rounded-xl border px-5 py-3 flex-1 min-w-[140px]"
          >
            <MaterialCommunityIcons name="file-download-outline" size={16} color={colors.foreground} />
            <Text style={{ color: colors.foreground }} className="text-sm font-semibold">
              {norm.downloadLabel}
            </Text>
          </TouchableOpacity>
        )}

        {links.official && (
          <TouchableOpacity
            onPress={() => Linking.openURL(links.official!)}
            style={{ borderColor: colors.border, backgroundColor: colors.background }}
            className="flex-row items-center justify-center gap-2 rounded-xl border px-5 py-3 flex-1 min-w-[140px]"
          >
            <MaterialCommunityIcons name="web" size={16} color={colors.foreground} />
            <Text style={{ color: colors.foreground }} className="text-sm font-semibold">
              Official Website
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export default NotificationHero;
