// app/(root)/(tabs)/index.tsx

import CategoryGrid from "@/src/components/home/CategoryGrid";
import JobCard, { Job } from "@/src/components/home/JobCard";
import StatsStrip from "@/src/components/home/StatsStrip";
import TabFilter from "@/src/components/home/TabFilter";
import SearchBar from "@/src/components/shared/SearchBar";
import { useAppTheme } from "@/src/theme/theme";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
// ---------------------------------------------------------------------------
// Mock data — replace with real API calls
// ---------------------------------------------------------------------------
const JOBS: Job[] = [
  {
    id: 1,
    org: "Staff Selection Commission",
    title: "SSC CGL Examination 2024",
    posts: "17,727 Posts",
    date: "24 July 2024",
    isNew: true,
    quota: [
      { label: "UR", value: "4500" },
      { label: "OBC", value: "2300" },
      { label: "SC", value: "1200" },
      { label: "ST", value: "800" },
    ],
    fee: "₹100 (Gen/OBC) | Nil (SC/ST/Women)",
  },
  {
    id: 2,
    org: "Railway Recruitment Board",
    title: "RRB NTPC 2024 Recruitment",
    posts: "11,558 Posts",
    date: "31 August 2024",
    isNew: false,
    quota: [
      { label: "UR", value: "3600" },
      { label: "OBC", value: "2100" },
      { label: "SC", value: "1100" },
      { label: "ST", value: "600" },
    ],
    fee: "₹500 (Gen/OBC) | Nil (SC/ST/Women/Ex-SM)",
  },
];

// ---------------------------------------------------------------------------
// Screen
// ---------------------------------------------------------------------------
export default function HomeScreen() {
  const [activeTab, setActiveTab] = useState("Jobs");
  const [searchQuery, setSearchQuery] = useState("");
  const { colors } = useAppTheme();
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={{ flex: 1 }}
      contentContainerStyle={{
        paddingHorizontal: 16,
        paddingBottom: insets.bottom + 70, // 70 = native tab bar height
      }}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      <SearchBar value={searchQuery} onChangeText={setSearchQuery} />
      <CategoryGrid />
      <StatsStrip />
      <TabFilter active={activeTab} onSelect={setActiveTab} />

      {JOBS.map((job) => (
        <JobCard key={job.id} job={job} onPress={() => {}} />
      ))}

      {JOBS.length === 0 && (
        <View className="items-center py-16 gap-3">
          <MaterialCommunityIcons
            name="briefcase-search-outline"
            size={48}
            color="#374151"
          />
          <Text style={{ color: colors.muted }} className="text-base">
            No {activeTab.toLowerCase()} found
          </Text>
        </View>
      )}
    </ScrollView>
  );
}
