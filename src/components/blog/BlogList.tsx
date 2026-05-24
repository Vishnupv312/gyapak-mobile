import { useAppTheme } from "@/src/theme/theme";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { ActivityIndicator, Text, TouchableOpacity, View } from "react-native";
import { BlogArticle, BlogPagination } from "@/src/service/blog.service";
import BlogCard from "./BlogCard";

/* ── Section Heading ── */
const SectionHeading = ({ title }: { title: string }) => {
  const theme = useAppTheme();
  return (
    <Text
      style={{
        fontSize: 18,
        fontWeight: "700",
        color: theme.colors.foreground,
        marginBottom: 14,
        letterSpacing: -0.3,
      }}
    >
      {title}
    </Text>
  );
};

/* ── Pagination ── */
interface PaginationProps {
  pagination: BlogPagination;
  onPageChange: (page: number) => void;
}

const BlogPaginationBar = ({ pagination, onPageChange }: PaginationProps) => {
  const theme = useAppTheme();
  const { currentPage, totalPages, total, limit } = pagination;

  if (totalPages <= 1) return null;

  const startItem = (currentPage - 1) * limit + 1;
  const endItem = Math.min(currentPage * limit, total);

  return (
    <View style={{ alignItems: "center", gap: 12, marginTop: 8 }}>
      <Text style={{ fontSize: 11, color: theme.colors.muted }}>
        Showing {startItem}–{endItem} of {total} articles
      </Text>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
        {/* Prev */}
        <TouchableOpacity
          id="blog-prev-page"
          onPress={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 4,
            paddingHorizontal: 14,
            paddingVertical: 8,
            borderRadius: 12,
            borderWidth: 1,
            borderColor: theme.colors.border,
            backgroundColor: theme.colors.card,
            opacity: currentPage === 1 ? 0.4 : 1,
          }}
        >
          <MaterialCommunityIcons
            name="chevron-left"
            size={16}
            color={theme.colors.foreground}
          />
          <Text
            style={{ fontSize: 13, fontWeight: "600", color: theme.colors.foreground }}
          >
            Prev
          </Text>
        </TouchableOpacity>

        {/* Page indicator */}
        <View
          style={{
            paddingHorizontal: 16,
            paddingVertical: 8,
            borderRadius: 12,
            backgroundColor: theme.colors.primary,
          }}
        >
          <Text style={{ fontSize: 13, fontWeight: "700", color: "#fff" }}>
            {currentPage} / {totalPages}
          </Text>
        </View>

        {/* Next */}
        <TouchableOpacity
          id="blog-next-page"
          onPress={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 4,
            paddingHorizontal: 14,
            paddingVertical: 8,
            borderRadius: 12,
            borderWidth: 1,
            borderColor: theme.colors.border,
            backgroundColor: theme.colors.card,
            opacity: currentPage === totalPages ? 0.4 : 1,
          }}
        >
          <Text
            style={{ fontSize: 13, fontWeight: "600", color: theme.colors.foreground }}
          >
            Next
          </Text>
          <MaterialCommunityIcons
            name="chevron-right"
            size={16}
            color={theme.colors.foreground}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

/* ── BlogList ── */
interface BlogListProps {
  posts: BlogArticle[];
  isLoading?: boolean;
  isError?: boolean;
  searchQuery?: string;
  pagination?: BlogPagination;
  onPageChange?: (page: number) => void;
}

const BlogList = ({
  posts,
  isLoading,
  isError,
  searchQuery,
  pagination,
  onPageChange,
}: BlogListProps) => {
  const theme = useAppTheme();

  if (isLoading) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center", paddingVertical: 60 }}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text style={{ marginTop: 12, color: theme.colors.muted, fontSize: 14 }}>
          Loading articles...
        </Text>
      </View>
    );
  }

  if (isError) {
    return (
      <View style={{ alignItems: "center", paddingVertical: 60, gap: 8 }}>
        <MaterialCommunityIcons
          name="alert-circle-outline"
          size={36}
          color={theme.colors.destructive}
        />
        <Text style={{ fontSize: 14, color: theme.colors.muted }}>
          Failed to load articles. Please try again.
        </Text>
      </View>
    );
  }

  /* ── Search results ── */
  if (searchQuery) {
    const safePostsForSearch = Array.isArray(posts) ? posts : [];
    const results = safePostsForSearch.filter((p) =>
      `${p.title} ${p.excerpt ?? ""}`
        .toLowerCase()
        .includes(searchQuery.toLowerCase()),
    );

    return (
      <View>
        <View
          style={{ flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 16 }}
        >
          <Text style={{ fontSize: 11, color: theme.colors.muted }}>
            Results for
          </Text>
          <Text
            style={{ fontSize: 12, fontWeight: "700", color: theme.colors.primary }}
          >
            "{searchQuery}"
          </Text>
          <View
            style={{
              paddingHorizontal: 8,
              paddingVertical: 2,
              borderRadius: 20,
              backgroundColor: theme.colors.primary + "20",
            }}
          >
            <Text
              style={{ fontSize: 11, fontWeight: "700", color: theme.colors.primary }}
            >
              {results.length}
            </Text>
          </View>
        </View>

        {results.length === 0 ? (
          <View style={{ alignItems: "center", paddingVertical: 60, gap: 8 }}>
            <MaterialCommunityIcons
              name="newspaper-variant-outline"
              size={36}
              color={theme.colors.muted}
            />
            <Text style={{ fontSize: 14, color: theme.colors.muted }}>
              No articles match "{searchQuery}"
            </Text>
          </View>
        ) : (
          results.map((post) => <BlogCard key={post.id || post._id || post.slug} post={post} />)
        )}
      </View>
    );
  }

  /* ── Empty state ── */
  const safePosts = Array.isArray(posts) ? posts : [];

  if (safePosts.length === 0) {
    return (
      <View style={{ alignItems: "center", paddingVertical: 60, gap: 8 }}>
        <MaterialCommunityIcons
          name="newspaper-variant-outline"
          size={36}
          color={theme.colors.muted}
        />
        <Text style={{ fontSize: 14, color: theme.colors.muted }}>
          No posts yet — check back soon.
        </Text>
      </View>
    );
  }

  const featuredPosts = safePosts.filter((p) => p.featuredPost);
  const regularPosts = safePosts.filter((p) => !p.featuredPost);

  return (
    <View>
      {/* Featured */}
      {featuredPosts.length > 0 && (
        <View style={{ marginBottom: 8 }}>
          <SectionHeading title="Featured Posts" />
          {featuredPosts.map((post) => (
            <BlogCard key={post.id || post._id || post.slug} post={post} featured />
          ))}
        </View>
      )}

      {/* Latest */}
      {regularPosts.length > 0 && (
        <View style={{ marginBottom: 8 }}>
          <SectionHeading title="Latest Posts" />
          {regularPosts.map((post) => (
            <BlogCard key={post.id || post._id || post.slug} post={post} />
          ))}
        </View>
      )}

      {/* Pagination */}
      {pagination && onPageChange && (
        <BlogPaginationBar pagination={pagination} onPageChange={onPageChange} />
      )}
    </View>
  );
};

export default BlogList;
