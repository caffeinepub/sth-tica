// Shared product type that bridges frontend (number) and backend (bigint) representations
export type Product = {
  id: number;
  name: string;
  description: string;
  price: number; // in cents (converted from bigint)
  category: string;
  imageHint: string;
};

export const CATEGORIES = [
  "All",
  "Home Decor",
  "Plants",
  "Stationery",
  "Lifestyle",
  "Accessories",
] as const;
export type Category = (typeof CATEGORIES)[number];

export const PRODUCT_CATEGORIES = [
  "Home Decor",
  "Plants",
  "Stationery",
  "Lifestyle",
  "Accessories",
] as const;
export type ProductCategory = (typeof PRODUCT_CATEGORIES)[number];

export function formatPrice(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}
