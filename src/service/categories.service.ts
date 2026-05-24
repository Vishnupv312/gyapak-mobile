import {
    CategoryApiResponse,
    CategoryListApiResponse,
} from "@/src/types/categories.types";
import { apiFetch } from "./api-client";

export const fetchCategoriesV2 = (slug: string) => {
  return apiFetch<CategoryApiResponse>(
    "main",
    `/api/category/v2/organizations/${slug}`,
    {
      method: "GET",
    },
  );
};

export const fetchAllCategoryList = () => {
  return apiFetch<CategoryListApiResponse>(
    "main",
    `/api/category/getCategories`,
    {
      method: "GET",
    },
  );
};
