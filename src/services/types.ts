// Core domain types — designed for relational DB migration

export interface Country {
  id: string;
  name: string;
  flag: string;
}

export interface City {
  id: string;
  name: string;
  countryId: string;
}

export interface Mall {
  id: string;
  name: string;
  cityId: string;
  countryId: string;
  latitude: number;
  longitude: number;
  /** Geofence radius in meters */
  radius: number;
}

export type StoreCategory =
  | "beauty"
  | "fashion"
  | "food"
  | "electronics"
  | "home"
  | "other";

export interface Store {
  id: string;
  name: string;
  logo: string;
  category: StoreCategory;
  mallId: string;
}

export const CATEGORY_LABELS: Record<StoreCategory, string> = {
  beauty: "Beauty & Cosmetics",
  fashion: "Fashion",
  food: "Food & Drinks",
  electronics: "Electronics",
  home: "Home & Lifestyle",
  other: "Other",
};

export const CATEGORY_ORDER: StoreCategory[] = [
  "fashion",
  "beauty",
  "electronics",
  "food",
  "home",
  "other",
];

/** Enriched mall with city/country names for display purposes */
export interface MallWithLocation extends Mall {
  cityName: string;
  countryName: string;
}
