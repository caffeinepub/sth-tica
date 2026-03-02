import type { Product } from "@/types/shop";
import { PackageSearch } from "lucide-react";
import { motion } from "motion/react";
import { ProductCard } from "./ProductCard";

type Props = {
  products: Product[];
  isLoading?: boolean;
  onViewDetail: (product: Product) => void;
};

function ProductSkeleton({ index }: { index: number }) {
  return (
    <div
      className="animate-pulse"
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      <div className="aspect-square rounded-2xl bg-muted mb-4" />
      <div className="space-y-2 px-0.5">
        <div className="h-4 bg-muted rounded-full w-3/4" />
        <div className="flex justify-between">
          <div className="h-3 bg-muted rounded-full w-1/4" />
          <div className="h-3 bg-muted rounded-full w-1/6" />
        </div>
      </div>
    </div>
  );
}

export function ProductGrid({
  products,
  isLoading = false,
  onViewDetail,
}: Props) {
  if (isLoading) {
    return (
      <section
        id="products"
        data-ocid="products.loading_state"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20"
      >
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-6 h-px bg-primary/30" />
            <div className="h-3 bg-muted rounded-full w-16 animate-pulse" />
          </div>
          <div className="h-9 bg-muted rounded-full w-48 animate-pulse" />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-9 sm:gap-x-6 sm:gap-y-12">
          <ProductSkeleton index={0} />
          <ProductSkeleton index={1} />
          <ProductSkeleton index={2} />
          <ProductSkeleton index={3} />
          <ProductSkeleton index={4} />
          <ProductSkeleton index={5} />
          <ProductSkeleton index={6} />
          <ProductSkeleton index={7} />
        </div>
      </section>
    );
  }

  if (products.length === 0) {
    return (
      <div
        data-ocid="products.empty_state"
        className="py-32 flex flex-col items-center justify-center gap-4 text-center"
      >
        <div className="w-20 h-20 rounded-2xl bg-muted flex items-center justify-center">
          <PackageSearch
            className="w-9 h-9 text-muted-foreground"
            strokeWidth={1.25}
          />
        </div>
        <div>
          <p className="font-display text-lg text-foreground font-semibold mb-1">
            No items found
          </p>
          <p className="font-body text-sm text-muted-foreground">
            Try selecting a different category above.
          </p>
        </div>
      </div>
    );
  }

  return (
    <section
      id="products"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="mb-12 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3"
      >
        <div>
          {/* Eyebrow matches hero treatment */}
          <div className="flex items-center gap-3 mb-3">
            <span className="block w-6 h-px bg-primary/50" />
            <span className="font-body text-xs font-semibold tracking-[0.2em] uppercase text-primary/80">
              Shop all
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-foreground leading-tight">
            Our Collection
          </h2>
        </div>
        <p className="font-body text-sm text-muted-foreground sm:text-right pb-1">
          {products.length} {products.length === 1 ? "piece" : "pieces"} crafted
          with care
        </p>
      </motion.div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-9 sm:gap-x-6 sm:gap-y-12">
        {products.map((product, i) => (
          <ProductCard
            key={product.id}
            product={product}
            index={i + 1}
            onViewDetail={onViewDetail}
          />
        ))}
      </div>
    </section>
  );
}
