import { useAppTheme } from "@/src/theme/theme";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { useRouter } from "expo-router";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { BlogArticle } from "@/src/service/blog.service";

const FALLBACK_IMAGE =
  "https://res.cloudinary.com/dtqdmrx5l/image/upload/v1769604398/placeholder_image_cbkpcl.png";
const FALLBACK_AVATAR =
  "https://res.cloudinary.com/dtqdmrx5l/image/upload/v1769603443/Group_61_shxcwr.jpg";

interface BlogCardProps {
  post: BlogArticle;
  featured?: boolean;
}

const BlogCard = ({ post, featured = false }: BlogCardProps) => {
  const theme = useAppTheme();
  const router = useRouter();

  const formattedDate = post.formattedDate || (post.createdAt ? new Date(post.createdAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }) : "Recent");

  const authorName = post.author?.name || "Gyapak Team";
  const authorAvatar = post.author?.avatar || FALLBACK_AVATAR;

  return (
    <TouchableOpacity
      id={`blog-card-${post.slug}`}
      activeOpacity={0.85}
      onPress={() => router.push(`/blog/${post.slug}` as any)}
      style={{
        backgroundColor: theme.colors.card,
        borderRadius: 20,
        overflow: "hidden",
        borderWidth: 1,
        borderColor: theme.colors.border,
        marginBottom: 14,
      }}
    >
      {/* Cover image */}
      <Image
        source={{ uri: post.imageUrl || FALLBACK_IMAGE }}
        style={{
          width: "100%",
          height: featured ? 200 : 160,
          backgroundColor: theme.colors.elevatedCard,
        }}
        resizeMode="cover"
      />

      {/* Content */}
      <View style={{ padding: 16, gap: 8 }}>
        {/* Meta row: date + read time */}
        <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
          <MaterialCommunityIcons
            name="calendar-outline"
            size={12}
            color={theme.colors.muted}
          />
          <Text style={{ fontSize: 11, color: theme.colors.muted }}>
            {formattedDate}
          </Text>
          {post.readTime && (
            <>
              <View
                style={{
                  width: 3,
                  height: 3,
                  borderRadius: 2,
                  backgroundColor: theme.colors.muted,
                }}
              />
              <MaterialCommunityIcons
                name="clock-outline"
                size={11}
                color={theme.colors.muted}
              />
              <Text style={{ fontSize: 11, color: theme.colors.muted }}>
                {post.readTime}m read
              </Text>
            </>
          )}
        </View>

        {/* Title */}
        <Text
          numberOfLines={2}
          style={{
            fontSize: featured ? 18 : 15,
            fontWeight: "700",
            lineHeight: featured ? 26 : 22,
            color: theme.colors.foreground,
            letterSpacing: -0.3,
          }}
        >
          {post.title}
        </Text>

        {/* Excerpt */}
        {post.excerpt && (
          <Text
            numberOfLines={2}
            style={{
              fontSize: 13,
              lineHeight: 19,
              color: theme.colors.muted,
            }}
          >
            {post.excerpt}
          </Text>
        )}

        {/* Footer: author + read more */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: 10,
            borderTopWidth: 1,
            borderTopColor: theme.colors.border,
            marginTop: 4,
          }}
        >
          {/* Author */}
          <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
            <Image
              source={{ uri: authorAvatar }}
              style={{
                width: 26,
                height: 26,
                borderRadius: 13,
                borderWidth: 1,
                borderColor: theme.colors.border,
              }}
            />
            <Text
              style={{
                fontSize: 12,
                fontWeight: "600",
                color: theme.colors.muted,
              }}
            >
              {authorName}
            </Text>
          </View>

          {/* Read more */}
          <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
            <Text
              style={{
                fontSize: 12,
                fontWeight: "700",
                color: theme.colors.primary,
              }}
            >
              Read More
            </Text>
            <MaterialCommunityIcons
              name="arrow-top-right"
              size={14}
              color={theme.colors.primary}
            />
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default BlogCard;
