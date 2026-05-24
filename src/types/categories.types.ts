type OrganizationType = {
  _id: string;
  abbreviation: string;
  logo: string;
  description: string;
  events: string[];
};

type CategoryDataType = {
  _id: string;
  category: string;
  slug: string; // e.g. "civil-services"
  shortDescription: string;
  logo: string;
  organizations: string[];
  __v: number;
};

export type CategoryApiResponse = {
  categoryData: CategoryDataType;
  data: OrganizationType[];
};

// Returned by GET /api/category/getCategories
export type CategoryListItem = {
  _id: string;
  category: string;
  slug: string; // e.g. "defence", "engineering"
  shortDescription?: string;
  logo?: string;
};

export type CategoryListApiResponse = {
  success: boolean;
  data: CategoryListItem[];
};
