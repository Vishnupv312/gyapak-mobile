import { apiFetch } from "./api-client";

/* ── Types ── */
export type BlogAuthor = {
  name: string;
  avatar?: string;
};

export type BlogArticle = {
  id: string;
  _id?: string;
  slug: string;
  title: string;
  excerpt?: string;
  imageUrl?: string;
  formattedDate?: string;
  createdAt?: string;
  updatedAt?: string;
  readTime?: number;
  featuredPost?: boolean;
  author?: BlogAuthor;
  category?: string;
};

export type BlogPagination = {
  currentPage: number;
  totalPages: number;
  total: number;
  limit: number;
};

export type BlogListResponse = {
  status: number;
  data: {
    blogs: BlogArticle[];
    pagination: BlogPagination;
  };
};

export type BlogSlugResponse = {
  success: boolean;
  data: BlogArticle & { content?: string };
};

/* ── API calls ── */
export const getBlogs = (page = 1, limit = 10, search?: string) => {
  const params = new URLSearchParams({
    page: String(page),
    limit: String(limit),
  });
  if (search) params.set("search", search);
  return apiFetch<BlogListResponse>(
    "admin",
    `/api/v1i2/blog?${params.toString()}`,
    {
      auth: false,
    },
  );
};

export const getBlogBySlug = (slug: string) =>
  apiFetch<BlogSlugResponse>("main", `/api/v1/blogs/${slug}`, { auth: false });
