import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import type { Product } from "@/types/shop";
import { formatPrice } from "@/types/shop";
import { Check, Plus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { ProductImage } from "./ProductImage";

type Props = {
  product: Product;
  index: number;
  onViewDetail: (product: Product) => void;
};

export function ProductCard({ product, index, onViewDetail }: Props) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  function handleAddToCart(e: React.MouseEvent) {
    e.stopPropagation();
    addItem(product, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  }

  return (
    <motion.article
      data-ocid={`products.item.${index}`}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.55,
        delay: (index % 4) * 0.075,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group cursor-pointer"
      onClick={() => onViewDetail(product)}
    >
      {/* Image container */}
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-muted mb-4 shadow-card group-hover:shadow-card-hover transition-shadow duration-400">
        <ProductImage
          imageHint={product.imageHint}
          name={product.name}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
          size={400}
        />

        {/* Rich hover scrim — warm-tinted with visible gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.18_0.012_50/0.55)] via-[oklch(0.18_0.012_50/0.15)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-350" />

        {/* Quick-add button — enters from bottom with scale */}
        <div className="absolute bottom-3 right-3">
          <AnimatePresence mode="wait">
            {added ? (
              <motion.button
                key="added"
                type="button"
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.7, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="w-10 h-10 rounded-full flex items-center justify-center bg-accent text-accent-foreground shadow-lg opacity-0 group-hover:opacity-100"
                aria-label="Added to cart"
              >
                <Check className="w-4 h-4" strokeWidth={2.5} />
              </motion.button>
            ) : (
              <motion.button
                key="add"
                type="button"
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.7, opacity: 0 }}
                transition={{ duration: 0.2 }}
                whileTap={{ scale: 0.88 }}
                data-ocid={`products.item.${index}.button`}
                onClick={handleAddToCart}
                aria-label={`Add ${product.name} to cart`}
                className="w-10 h-10 rounded-full flex items-center justify-center bg-primary text-primary-foreground shadow-[0_4px_16px_oklch(0.52_0.1_10/0.35)] hover:bg-primary/90 transition-colors duration-200 opacity-0 group-hover:opacity-100"
              >
                <Plus className="w-4 h-4" strokeWidth={2.5} />
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Product info — clear 3-level hierarchy */}
      <div className="px-0.5 space-y-2">
        {/* Name — primary, dominant */}
        <h3 className="font-display text-[0.9375rem] font-semibold text-foreground leading-snug line-clamp-1 group-hover:text-primary transition-colors duration-200">
          {product.name}
        </h3>

        {/* Category + Price row — secondary info */}
        <div className="flex items-center justify-between gap-2">
          <Badge
            variant="secondary"
            className="font-body text-[0.6875rem] px-2 py-0.5 rounded-full bg-accent/60 text-accent-foreground border-0 font-medium tracking-wide"
          >
            {product.category}
          </Badge>
          {/* Price — accented, clearly readable */}
          <span className="font-body text-sm font-semibold text-primary/80 shrink-0 tabular-nums">
            {formatPrice(product.price)}
          </span>
        </div>

        {/* Mobile-only "Add" button — below the fold interaction */}
        <Button
          size="sm"
          variant="ghost"
          data-ocid={`products.item.${index}.button`}
          onClick={handleAddToCart}
          className="h-7 px-2.5 font-body text-xs font-medium text-primary hover:bg-primary/10 hover:text-primary rounded-full transition-colors duration-200 md:hidden -ml-1.5 mt-0.5"
        >
          {added ? "Added ✓" : "+ Add to cart"}
        </Button>
      </div>
    </motion.article>
  );
}
