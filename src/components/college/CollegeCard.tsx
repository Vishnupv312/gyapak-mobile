import { useAppTheme } from "@/src/theme/theme";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { useRouter } from "expo-router";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { CollegeData } from "@/src/service/college.service";

interface CollegeCardProps {
  college: CollegeData;
}

const CollegeCard = ({ college }: CollegeCardProps) => {
  const theme = useAppTheme();
  const router = useRouter();

  return (
    <TouchableOpacity
      id={`college-card-${college.slug}`}
      activeOpacity={0.85}
      onPress={() => router.push(`/college/${college.slug}` as any)}
      style={{
        backgroundColor: theme.colors.card,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: theme.colors.border,
        marginBottom: 14,
        overflow: "hidden",
        flexDirection: "row",
        alignItems: "center",
      }}
    >
      {/* Logo panel */}
      <View
        style={{
          width: 110,
          height: 110,
          alignItems: "center",
          justifyContent: "center",
          padding: 16,
          backgroundColor: theme.colors.elevatedCard,
        }}
      >
        <Image
          source={{ uri: college.image }}
          style={{ width: 78, height: 78 }}
          resizeMode="contain"
        />
      </View>

      {/* Text content */}
      <View style={{ flex: 1, padding: 16, gap: 6 }}>
        <Text
          style={{
            fontSize: 20,
            fontWeight: "800",
            letterSpacing: -0.5,
            color: theme.colors.foreground,
          }}
        >
          {college.name}
        </Text>
        <Text
          numberOfLines={3}
          style={{
            fontSize: 12,
            lineHeight: 18,
            color: theme.colors.muted,
          }}
        >
          {college.description}
        </Text>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 4,
            marginTop: 4,
          }}
        >
          <Text
            style={{
              fontSize: 12,
              fontWeight: "700",
              color: theme.colors.primary,
            }}
          >
            Know more
          </Text>
          <MaterialCommunityIcons
            name="arrow-right"
            size={14}
            color={theme.colors.primary}
          />
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default CollegeCard;
