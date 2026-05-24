import React, { useState, useEffect } from "react";
import {
  ActivityIndicator,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
  Keyboard,
  StyleSheet,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";

// Custom theme & service imports
import { useAppTheme } from "@/src/theme/theme";
import {
  getNotificationBySlug,
  getSimilarPostingBySlug,
  getAllNotificationByType,
} from "@/src/service/career.service";

// Component imports (named exactly as NextJS equivalents)
import SearchBar from "@/src/components/shared/SearchBar";
import ExpiryBanner from "@/src/components/careers/ExpiryBanner";
import NotificationHero from "@/src/components/careers/NotificationHero";
import NotificationInteractions from "@/src/components/careers/NotificationInteractions";
import BannerImage from "@/src/components/careers/BannerImage";
import SectionRenderer from "@/src/components/careers/SectionRenderer";
import DocumentImages from "@/src/components/careers/DocumentImages";
import FaqSection from "@/src/components/careers/FaqSection";
import SuggestionsGrid from "@/src/components/careers/suggestion/SuggestionsGrid";

export default function NotificationPage() {
  const { colors } = useAppTheme();
  const insets = useSafeAreaInsets();

  // Search & Navigation States
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [searching, setSearching] = useState(false);
  const [activeSlug, setActiveSlug] = useState<string | null>(null);

  // Main UI States
  const [loading, setLoading] = useState(true);
  const [notification, setNotification] = useState<any>(null);
  const [suggestions, setSuggestions] = useState<any[]>([]);

  // 1. Debounced Search Handler
  useEffect(() => {
    if (searchQuery.trim().length < 2) {
      setSearchResults([]);
      return;
    }

    const timer = setTimeout(async () => {
      try {
        setSearching(true);
        // Search across 'job' types
        const res = await getAllNotificationByType("job", {
          search: searchQuery,
          limit: 5,
        });
        if (res?.success && Array.isArray(res.data)) {
          setSearchResults(res.data);
        } else {
          setSearchResults([]);
        }
      } catch (error) {
        console.error("Failed to search jobs:", error);
      } finally {
        setSearching(false);
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  // 2. Fetch Default Latest Job if no activeSlug exists
  useEffect(() => {
    async function loadDefaultJob() {
      try {
        setLoading(true);
        const res = await getAllNotificationByType("job", { limit: 1 });
        if (res?.success && Array.isArray(res.data) && res.data.length > 0) {
          setActiveSlug(res.data[0].slug);
        } else {
          setLoading(false);
        }
      } catch (error) {
        console.error("Failed to load default latest job:", error);
        setLoading(false);
      }
    }

    if (!activeSlug) {
      loadDefaultJob();
    }
  }, [activeSlug]);

  // 3. Fetch Full Notification Details when activeSlug changes
  useEffect(() => {
    if (!activeSlug) return;

    async function fetchNotificationDetails() {
      try {
        setLoading(true);
        const [notificationRes, suggestionsRes] = await Promise.all([
          getNotificationBySlug(activeSlug!, false),
          getSimilarPostingBySlug(activeSlug!).catch(() => null),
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
        console.error("Failed to load notification details:", error);
        setNotification(null);
        setSuggestions([]);
      } finally {
        setLoading(false);
      }
    }

    fetchNotificationDetails();
  }, [activeSlug]);

  // Handler when user taps a search result item
  const handleSelectJob = (slug: string) => {
    setActiveSlug(slug);
    setSearchQuery("");
    setSearchResults([]);
    Keyboard.dismiss();
  };

  return (
    <View
      style={{ flex: 1, backgroundColor: colors.background }}
      className="px-4 pt-4"
    >
      {/* Header Search Section */}
      <View style={{ paddingTop: 4 }}>
        <SearchBar
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Search jobs & active notifications..."
        />

        {/* Search Loader & Results Panel */}
        {searching && (
          <View className="py-3 items-center justify-center">
            <ActivityIndicator size="small" color={colors.primary} />
          </View>
        )}

        {!searching && searchResults.length > 0 && (
          <View
            className="absolute top-16 left-0 right-0 z-50 rounded-2xl border p-2 shadow-lg"
            style={{
              borderColor: colors.border,
              backgroundColor: colors.elevatedCard,
            }}
          >
            {searchResults.map((item) => (
              <TouchableOpacity
                key={item._id}
                onPress={() => handleSelectJob(item.slug)}
                className="flex-row items-center gap-3 p-3 border-b border-slate-100 last:border-b-0"
                style={{ borderBottomColor: colors.border }}
              >
                <MaterialCommunityIcons
                  name="briefcase-outline"
                  size={16}
                  color={colors.primary}
                />
                <View className="flex-1">
                  <Text
                    className="text-xs font-semibold"
                    style={{ color: colors.muted }}
                    numberOfLines={1}
                  >
                    {item.orgId?.name ?? "Job Alert"}
                  </Text>
                  <Text
                    className="text-sm font-bold mt-0.5"
                    style={{ color: colors.foreground }}
                    numberOfLines={1}
                  >
                    {item.meta?.title ?? item.title}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </View>

      {/* Main Details Section */}
      {loading ? (
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color={colors.primary} />
          <Text className="mt-3 text-sm" style={{ color: colors.muted }}>
            Loading notification details...
          </Text>
        </View>
      ) : notification ? (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: insets.bottom + 80 }}
          keyboardShouldPersistTaps="handled"
        >
          {/* Expiry Warning */}
          {notification.isExpired === true && <ExpiryBanner />}

          {/* Hero Header */}
          <NotificationHero notification={notification} />

          {/* User Interactions (Likes, Save, Comments, Share) */}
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
              slug={activeSlug || ""}
              onSelectSuggestion={handleSelectJob}
            />
          )}
        </ScrollView>
      ) : (
        /* Empty / No Jobs Found state */
        <View className="flex-1 items-center justify-center py-16 gap-3">
          <MaterialCommunityIcons
            name="file-search-outline"
            size={48}
            color={colors.muted}
          />
          <Text className="text-base font-medium" style={{ color: colors.foreground }}>
            No active notification selected
          </Text>
          <Text className="text-sm text-center px-6" style={{ color: colors.muted }}>
            Search for an exam, vacancy, or job posting in the search bar above to begin.
          </Text>
        </View>
      )}
    </View>
  );
}
