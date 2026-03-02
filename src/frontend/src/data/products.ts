// Re-export shared types for backwards compatibility
export type { Product, Category } from "@/types/shop";
export { CATEGORIES, formatPrice } from "@/types/shop";

import type { Product } from "@/types/shop";

export const products: Product[] = [
  {
    id: 0,
    name: "Soy Wax Candle",
    description:
      "Hand-poured soy wax candle with lavender and vanilla scent. Burns cleanly for up to 50 hours.",
    price: 2800,
    category: "Home Decor",
    imageHint: "candle",
  },
  {
    id: 1,
    name: "Ceramic Bud Vase",
    description:
      "Minimalist hand-thrown ceramic vase with a matte glaze, perfect for a single stem.",
    price: 3500,
    category: "Home Decor",
    imageHint: "vase",
  },
  {
    id: 2,
    name: "Dried Pampas Grass",
    description:
      "Naturally dried pampas grass plume, soft blush tone. Adds effortless texture to any space.",
    price: 1800,
    category: "Plants",
    imageHint: "pampas",
  },
  {
    id: 3,
    name: "Linen Desk Journal",
    description:
      "A5 linen-covered journal with 200 dot-grid pages. Perfect for journaling or sketching.",
    price: 2200,
    category: "Stationery",
    imageHint: "journal",
  },
  {
    id: 4,
    name: "Pressed Flower Print",
    description:
      "Fine-art giclée print of hand-pressed botanicals on archival cotton paper.",
    price: 4500,
    category: "Home Decor",
    imageHint: "botanical",
  },
  {
    id: 5,
    name: "Terracotta Plant Pot",
    description:
      "Unglazed terracotta pot with drainage hole, hand-stamped geometric pattern. 4-inch size.",
    price: 1600,
    category: "Plants",
    imageHint: "terracotta",
  },
  {
    id: 6,
    name: "Sandalwood Incense Set",
    description:
      "Set of 30 hand-rolled sandalwood incense sticks with a cedarwood holder.",
    price: 1400,
    category: "Lifestyle",
    imageHint: "incense",
  },
  {
    id: 7,
    name: "Silk Scrunchie Set",
    description:
      "Set of 3 pure silk scrunchies in sage, blush, and ivory. Gentle on hair.",
    price: 2000,
    category: "Accessories",
    imageHint: "scrunchie",
  },
  {
    id: 8,
    name: "Washi Tape Set",
    description:
      "Pack of 6 patterned washi tapes in muted botanical designs for journaling and decor.",
    price: 1200,
    category: "Stationery",
    imageHint: "washi tape",
  },
  {
    id: 9,
    name: "Crystal Sun Catcher",
    description:
      "Hand-strung rainbow crystal prism that casts dreamy light patterns across any room.",
    price: 3200,
    category: "Home Decor",
    imageHint: "crystal",
  },
  {
    id: 10,
    name: "Linen Tote Bag",
    description:
      "Natural undyed linen tote with a subtle embroidered floral motif. Market-bag sized.",
    price: 2600,
    category: "Accessories",
    imageHint: "tote bag",
  },
  {
    id: 11,
    name: "Eucalyptus Bundle",
    description:
      "Dried eucalyptus stem bundle for shower aromatherapy or vase arrangements.",
    price: 1500,
    category: "Plants",
    imageHint: "eucalyptus",
  },
];
