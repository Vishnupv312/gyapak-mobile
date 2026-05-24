import React, { useState, useEffect } from "react";
import {
  ActivityIndicator,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";

// Custom theme & service imports
import { useAppTheme } from "@/src/theme/theme";
import {
  getNotificationBySlug,
  getSimilarPostingBySlug,
} from "@/src/service/career.service";

// Component imports
import ExpiryBanner from "@/src/components/careers/ExpiryBanner";
import NotificationHero from "@/src/components/careers/NotificationHero";
import NotificationInteractions from "@/src/components/careers/NotificationInteractions";
import BannerImage from "@/src/components/careers/BannerImage";
import SectionRenderer from "@/src/components/careers/SectionRenderer";
import DocumentImages from "@/src/components/careers/DocumentImages";
import FaqSection from "@/src/components/careers/FaqSection";
import SuggestionsGrid from "@/src/components/careers/suggestion/SuggestionsGrid";

export default function NotificationSlug() {
  const { slug } = useLocalSearchParams();
  const router = useRouter();
  const { colors } = useAppTheme();
  const insets = useSafeAreaInsets();

  const safeSlug = Array.isArray(slug) ? slug[0] : slug;

  // Main UI States
  const [loading, setLoading] = useState(true);
  const [notification, setNotification] = useState<any>(null);
  const [suggestions, setSuggestions] = useState<any[]>([]);

  // Fetch Full Notification Details when safeSlug changes
  useEffect(() => {
    if (!safeSlug) return;

    async function fetchNotificationDetails() {
      try {
        setLoading(true);
        const [notificationRes, suggestionsRes] = await Promise.all([
          getNotificationBySlug(safeSlug, false),
          getSimilarPostingBySlug(safeSlug).catch(() => null),
        ]);

        if (notificationRes?.success && notificationRes.data) {
          setNotification(notificationRes.data);
        } else {
          setNotification(null);
        }

        if (suggestionsRes?.success && Array.isArray(suggestionsRes.suggestions)) {
          setSuggestions(suggestionsRes.suggestions);
        } else {
          setSuggestions([]);
        }
      } catch (error) {
        console.error("Failed to load notification details in slug view:", error);
        setNotification(null);
        setSuggestions([]);
      } finally {
        setLoading(false);
      }
    }

    fetchNotificationDetails();
  }, [safeSlug]);

  const handleSelectSuggestion = (newSlug: string) => {
    router.push({
      pathname: "/(root)/(tabs)/careers/[slug]",
      params: { slug: newSlug },
    });
  };

  return (
    <View
      style={{ flex: 1, backgroundColor: colors.background }}
      className="px-4"
    >
      {/* Back Navigation Bar */}
      <View
        className="flex-row items-center py-3 gap-3 border-b mb-2"
        style={{ paddingTop: 4, borderBottomColor: colors.border }}
      >
        <TouchableOpacity
          onPress={() => router.back()}
          className="w-10 h-10 rounded-full items-center justify-center border"
          style={{ borderColor: colors.border, backgroundColor: colors.elevatedCard }}
        >
          <MaterialCommunityIcons name="arrow-left" size={20} color={colors.foreground} />
        </TouchableOpacity>
        <Text className="text-lg font-bold flex-1" numberOfLines={1} style={{ color: colors.foreground }}>
          {notification?.orgId?.abbreviation ? `${notification.orgId.abbreviation} Notice` : "Job Alert Details"}
        </Text>
      </View>

      {loading ? (
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color={colors.primary} />
          <Text className="mt-3 text-sm" style={{ color: colors.muted }}>
            Loading alert details...
          </Text>
        </View>
      ) : notification ? (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: insets.bottom + 80 }}
        >
          {/* Expiry Warning */}
          {notification.isExpired === true && <ExpiryBanner />}

          {/* Hero Header */}
          <NotificationHero notification={notification} />

          {/* User Interactions */}
          <NotificationInteractions
            postId={notification._id}
            initialLikeCount={notification.likesCount}
            title={notification.meta?.title ?? "Government Job"}
          />

          {/* Banner Graphic */}
          <BannerImage image={notification.bannerImage || ""} />

          {/* Dynamic Content Sections */}
          <View className="mt-2">
            {(notification.sections || [])
              .filter((s: any) => s.visible)
              .sort((a: any, b: any) => a.order - b.order)
              .map((section: any) => (
                <SectionRenderer
                  key={`${section.type}-${section.order}`}
                  section={section}
                />
              ))}
          </View>

          {/* Official Document PDFs / Scans */}
          {notification.officialDocumentImage &&
            notification.officialDocumentImage.length > 0 && (
              <DocumentImages
                images={notification.officialDocumentImage}
                title={`${notification.orgId?.abbreviation || "Official"}-Notice.pdf`}
              />
            )}

          {/* FAQ Accordion */}
          {notification.faq && notification.faq.length > 0 && (
            <FaqSection faqs={notification.faq} />
          )}

          {/* Related Suggestions Grid */}
          {suggestions.length > 0 && (
            <SuggestionsGrid
              suggestions={suggestions}
              slug={safeSlug || ""}
              onSelectSuggestion={handleSelectSuggestion}
            />
          )}
        </ScrollView>
      ) : (
        /* Empty / Error state */
        <View className="flex-1 items-center justify-center py-16 gap-3">
          <MaterialCommunityIcons
            name="alert-circle-outline"
            size={48}
            color={colors.destructive}
          />
          <Text className="text-base font-bold" style={{ color: colors.foreground }}>
            Notification Not Found
          </Text>
          <Text className="text-sm text-center px-6" style={{ color: colors.muted }}>
            The requested government career notification alert could not be retrieved from the server.
          </Text>
          <TouchableOpacity
            onPress={() => router.back()}
            className="rounded-full px-6 py-2.5 mt-4"
            style={{ backgroundColor: colors.primary }}
          >
            <Text className="text-white font-bold">Go Back</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}
