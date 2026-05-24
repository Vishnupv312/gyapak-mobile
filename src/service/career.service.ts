import {
    NotificationResponse,
    SlugTypeNotificationResponse,
    WalkInNotification,
} from "@/src/types/career.types";
import { apiFetch } from "./api-client";

export const getNotificationsByType = (type: string) => {
  const res = apiFetch<NotificationResponse>(
    "main",
    `/api/v1/careers/type/${type}`,
  );
  return res;
};

export type ApiResponse = {
  success: boolean;
  data: SlugTypeNotificationResponse;
  message?: string;
};

export const getNotificationBySlug = async (
  slug: string,
  isOld?: boolean,
  id?: string,
) => {
  const params = new URLSearchParams({ isOld: String(isOld) });
  if (id) params.set("id", id);

  return await apiFetch<ApiResponse>(
    "main",
    `/api/v1/careers/slug/${slug}?${params.toString()}`,
    { method: "GET" },
  );
};

type similarResponse = {
  success: boolean;
  sourceSlug: string;
  suggestions: suggestion[];
};

type suggestion = {
  notificationId: string;
  slug: string;
  title: string;
  notificationType: string;
  orgId: string;
  orgName: string;
  bannerImage: string;
  qualification: string;
  score: number;
  matchedOn: string[];
  publishedAt: string;
  viewCount: number;
  description: string;
};

type meta = {
  description: string;
};

export const getSimilarPostingBySlug = async (slug: string) => {
  return await apiFetch<similarResponse>(
    "main",
    `api/v1/careers/related/${slug}?limit=8`,
  );
};

export function formatSalary(min: number, max: number): string {
  if (!min && !max) return "Not Disclosed";
  const fmt = (n: number) =>
    n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : `₹${(n / 1000).toFixed(0)}K`;
  return `${fmt(min)} – ${fmt(max)}`;
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
export type TypeApiResponse = {
  success: boolean;
  data: NotificationResponse[];
  count: number;
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
};

export const getAllNotificationByType = async (
  slug: string,
  params?: {
    page?: number;
    limit?: number;
    search?: string;
    sortBy?: string;
    sortOrder?: "asc" | "desc";
    status?: string;
    orgId?: string;
  },
) => {
  const searchParams = new URLSearchParams();

  if (params?.page) searchParams.set("page", String(params.page));
  if (params?.limit) searchParams.set("limit", String(params.limit));
  if (params?.search) searchParams.set("search", params.search);
  if (params?.sortBy) searchParams.set("sortBy", params.sortBy);
  if (params?.sortOrder) searchParams.set("sortOrder", params.sortOrder);
  if (params?.status) searchParams.set("status", params.status);
  if (params?.orgId) searchParams.set("orgId", params.orgId);

  const query = searchParams.toString();
  const url = `/api/v1/careers/type/${slug}${query ? `?${query}` : ""}`;

  console.log("url is ---->", url);
  const res = await apiFetch<TypeApiResponse>("main", url);
  console.log("test hai", res);
  return res;
};

// ─── Author API ────────────────────────────────────────────────────────────

export type Author = {
  _id: string;
  name: string;
  isActive: boolean;
};

export type AuthorsApiResponse = {
  success: boolean;
  data: Author[];
};

export const getActiveAuthors = async () => {
  return await apiFetch<AuthorsApiResponse>(
    "main",
    `/api/authors?isActive=true`,
  );
};

type APItype = {
  data: WalkInNotification[];
};

export const getWalkinLinks = async () => {
  return await apiFetch<APItype>(
    "main",
    `api/v1/careers/notifications/walk-in`,
  );
};

export type AuthorDetail = {
  _id: string;
  name: string;
  designation?: string;
  profileImage?: string;
  description?: string;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
};

export type AuthorCareerApiResponse = {
  success: boolean;
  data: NotificationResponse[];
  count?: number;
  total?: number;
  page?: number;
  limit?: number;
  totalPages?: number;
  hasNextPage?: boolean;
  hasPrevPage?: boolean;
  meta?: {
    total: number;
    page: number;
    limit: number;
    pages: number;
    author?: string;
  };
};

export const getCareersByAuthor = async (
  author: string,
  params?: { type?: string; page?: number; limit?: number },
) => {
  const sp = new URLSearchParams();
  sp.set("author", author);
  if (params?.type) sp.set("type", params.type);
  if (params?.page) sp.set("page", String(params.page));
  if (params?.limit) sp.set("limit", String(params.limit));

  console.log(sp.toString());
  return await apiFetch<AuthorCareerApiResponse>(
    "admin",
    `/api/careers/by-author?${sp.toString()}`,
    { revalidate: 200 } as any,
  );
};
