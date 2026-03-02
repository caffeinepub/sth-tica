import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useCart } from "@/context/CartContext";
import type { Product } from "@/types/shop";
import { formatPrice } from "@/types/shop";
import { Minus, Plus, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { ProductImage } from "./ProductImage";

type Props = {
  product: Product | null;
  onClose: () => void;
};

export function ProductModal({ product, onClose }: Props) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);

  function handleAddToCart() {
    if (!product) return;
    addItem(product, quantity);
    toast.success(`${product.name} added to cart`, {
      description: `${quantity} × ${formatPrice(product.price)}`,
    });
    onClose();
    setQuantity(1);
  }

  function adjustQuantity(delta: number) {
    setQuantity((prev) => Math.min(10, Math.max(1, prev + delta)));
  }

  return (
    <Dialog open={!!product} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        data-ocid="product_modal.dialog"
        className="max-w-2xl p-0 overflow-hidden rounded-2xl border-border bg-card"
        onInteractOutside={onClose}
      >
        {/* Custom close button */}
        <button
          type="button"
          data-ocid="product_modal.close_button"
          onClick={onClose}
          className="absolute right-4 top-4 z-10 w-8 h-8 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors duration-200 hover:bg-background"
          aria-label="Close product detail"
        >
          <X className="w-4 h-4" strokeWidth={2} />
        </button>

        <div className="grid grid-cols-1 sm:grid-cols-2">
          {/* Image */}
          <div className="aspect-square sm:aspect-auto overflow-hidden bg-muted">
            {product && (
              <ProductImage
                imageHint={product.imageHint}
                name={product.name}
                className="w-full h-full object-cover"
                size={600}
              />
            )}
          </div>

          {/* Details */}
          <div className="p-6 sm:p-8 flex flex-col">
            {product && (
              <>
                <DialogHeader className="mb-0">
                  <Badge
                    variant="secondary"
                    className="w-fit font-body text-xs px-2.5 py-0.5 rounded-full bg-accent/70 text-accent-foreground border-0 font-medium mb-3"
                  >
                    {product.category}
                  </Badge>
                  <DialogTitle className="font-display text-2xl font-semibold text-foreground leading-tight mb-2">
                    {product.name}
                  </DialogTitle>
                  <DialogDescription className="font-body text-base text-muted-foreground leading-relaxed">
                    {product.description}
                  </DialogDescription>
                </DialogHeader>

                <div className="mt-6 mb-8">
                  <span className="font-display text-3xl font-semibold text-foreground">
                    {formatPrice(product.price)}
                  </span>
                </div>

                {/* Quantity selector */}
                <div className="mb-6">
                  <p className="font-body text-sm font-medium text-muted-foreground mb-2">
                    Quantity
                  </p>
                  <div
                    data-ocid="product_modal.select"
                    className="flex items-center gap-3"
                  >
                    <button
                      type="button"
                      onClick={() => adjustQuantity(-1)}
                      disabled={quantity <= 1}
                      className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-foreground hover:bg-muted transition-colors duration-200 disabled:opacity-40 disabled:cursor-not-allowed"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="w-3.5 h-3.5" strokeWidth={2.5} />
                    </button>
                    <span className="font-body text-lg font-semibold text-foreground min-w-[2rem] text-center">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => adjustQuantity(1)}
                      disabled={quantity >= 10}
                      className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-foreground hover:bg-muted transition-colors duration-200 disabled:opacity-40 disabled:cursor-not-allowed"
                      aria-label="Increase quantity"
                    >
                      <Plus className="w-3.5 h-3.5" strokeWidth={2.5} />
                    </button>
                  </div>
                </div>

                {/* Add to cart */}
                <div className="mt-auto">
                  <Button
                    data-ocid="product_modal.submit_button"
                    onClick={handleAddToCart}
                    className="w-full rounded-full py-3 font-body font-medium text-base bg-primary hover:bg-primary/90 text-primary-foreground transition-all duration-300"
                    size="lg"
                  >
                    Add to Cart — {formatPrice(product.price * quantity)}
                  </Button>
                </div>
              </>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
