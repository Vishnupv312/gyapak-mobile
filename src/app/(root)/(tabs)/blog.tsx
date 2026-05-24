import BlogList from "@/src/components/blog/BlogList";
import { getBlogs } from "@/src/service/blog.service";
import { useAppTheme } from "@/src/theme/theme";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import {
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";

const BlogPage = () => {
  const theme = useAppTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["blogs", page],
    queryFn: async () => {
      const res = await getBlogs(page, 10);
      console.log("[Blog API raw]", JSON.stringify(res).slice(0, 500));
      return res;
    },
    staleTime: 5 * 60 * 1000,
  });

  return (
    <View
      style={{ flex: 1, backgroundColor: theme.colors.background }}
    >
      {/* Header */}
      <View
        style={{
          paddingTop: 12,
          paddingBottom: 16,
          paddingHorizontal: 20,
          backgroundColor: theme.colors.background,
          borderBottomWidth: 1,
          borderBottomColor: theme.colors.border,
          gap: 14,
        }}
      >
        {/* Title row */}
        <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
          <TouchableOpacity
            id="blog-back"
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
              Blog
            </Text>
          </View>
        </View>

        {/* Search bar */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 10,
            paddingHorizontal: 14,
            paddingVertical: 10,
            borderRadius: 14,
            backgroundColor: theme.colors.card,
            borderWidth: 1.5,
            borderColor: searchFocused ? theme.colors.primary : theme.colors.border,
          }}
        >
          <MaterialCommunityIcons
            name="magnify"
            size={18}
            color={theme.colors.muted}
          />
          <TextInput
            id="blog-search"
            value={search}
            onChangeText={setSearch}
            placeholder="Search articles..."
            placeholderTextColor={theme.colors.muted + "80"}
            style={{
              flex: 1,
              fontSize: 14,
              color: theme.colors.foreground,
              padding: 0,
            }}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
          />
          {search.length > 0 && (
            <TouchableOpacity id="blog-search-clear" onPress={() => setSearch("")}>
              <MaterialCommunityIcons
                name="close-circle"
                size={16}
                color={theme.colors.muted}
              />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Content */}
      <ScrollView
        contentContainerStyle={{
          padding: 20,
          paddingBottom: insets.bottom + 24,
        }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <BlogList
          posts={data?.data?.blogs ?? []}
          isLoading={isLoading}
          isError={isError}
          searchQuery={search || undefined}
          pagination={data?.data?.pagination}
          onPageChange={(p) => {
            setPage(p);
            setSearch("");
          }}
        />
      </ScrollView>
    </View>
  );
};

export default BlogPage;
