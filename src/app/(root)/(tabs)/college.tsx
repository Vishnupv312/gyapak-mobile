import CollegeCard from "@/src/components/college/CollegeCard";
import { COLLEGE_LIST } from "@/src/service/college.service";
import { useAppTheme } from "@/src/theme/theme";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { useRouter } from "expo-router";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const CollegePage = () => {
  const theme = useAppTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      {/* Header */}
      <View
        style={{
          paddingTop: 12,
          paddingBottom: 16,
          paddingHorizontal: 20,
          backgroundColor: theme.colors.background,
          borderBottomWidth: 1,
          borderBottomColor: theme.colors.border,
        }}
      >
        <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
          <TouchableOpacity
            id="college-back"
            onPress={() => router.back()}
            style={{
              width: 36,
              height: 36,
              borderRadius: 18,
              backgroundColor: theme.colors.card,
              borderWidth: 1,
              borderColor: theme.colors.border,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <MaterialCommunityIcons
              name="arrow-left"
              size={18}
              color={theme.colors.foreground}
            />
          </TouchableOpacity>
          <View style={{ flex: 1 }}>
            <Text
              style={{
                fontSize: 11,
                fontWeight: "700",
                letterSpacing: 2,
                textTransform: "uppercase",
                color: theme.colors.primary,
              }}
            >
              Gyapak
            </Text>
            <Text
              style={{
                fontSize: 22,
                fontWeight: "800",
                letterSpacing: -0.5,
                color: theme.colors.foreground,
              }}
            >
              Colleges
            </Text>
          </View>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={{
          padding: 20,
          paddingBottom: insets.bottom + 24,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Intro section — mirrors HeroCollegeComponent intent */}
        <View
          style={{
            backgroundColor: theme.colors.card,
            borderRadius: 20,
            padding: 20,
            marginBottom: 24,
            borderWidth: 1,
            borderColor: theme.colors.border,
            gap: 8,
          }}
        >
          <Text
            style={{
              fontSize: 22,
              fontWeight: "800",
              letterSpacing: -0.5,
              color: theme.colors.foreground,
            }}
          >
            Explore Top Institutions
          </Text>
          <Text
            style={{
              fontSize: 13,
              fontStyle: "italic",
              color: theme.colors.muted,
            }}
          >
            "The expert in anything was once a beginner."
          </Text>
          <Text
            style={{
              fontSize: 14,
              lineHeight: 21,
              color: theme.colors.muted,
              marginTop: 4,
            }}
          >
            Browse openings and exam notifications from India's most prestigious
            institutions — IIT, IIM, AIIMS, NIT, and more.
          </Text>
        </View>

        {/* College cards */}
        {COLLEGE_LIST.map((college) => (
          <CollegeCard key={college._id} college={college} />
        ))}
      </ScrollView>
    </View>
  );
};

export default CollegePage;
