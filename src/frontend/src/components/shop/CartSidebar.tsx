import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/types/shop";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { toast } from "sonner";
import { ProductImage } from "./ProductImage";

export function CartSidebar() {
  const {
    items,
    isCartOpen,
    closeCart,
    removeItem,
    updateQuantity,
    subtotal,
    clearCart,
  } = useCart();

  function handleCheckout() {
    toast.success("Order placed successfully! 🌸", {
      description: "Thank you for your purchase. We'll be in touch soon.",
    });
    clearCart();
    closeCart();
  }

  return (
    <Sheet open={isCartOpen} onOpenChange={(open) => !open && closeCart()}>
      <SheetContent
        data-ocid="cart.panel"
        side="right"
        className="w-full sm:w-[420px] p-0 bg-card border-l border-border flex flex-col"
      >
        {/* Header */}
        <SheetHeader className="px-6 py-5 border-b border-border flex-row items-center justify-between space-y-0">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-primary" strokeWidth={1.5} />
            <SheetTitle className="font-display text-lg font-semibold text-foreground">
              Your Cart
            </SheetTitle>
            {items.length > 0 && (
              <span className="font-body text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
                {items.reduce((s, i) => s + i.quantity, 0)} items
              </span>
            )}
          </div>
          <button
            type="button"
            data-ocid="cart.close_button"
            onClick={closeCart}
            className="w-8 h-8 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors duration-200"
            aria-label="Close cart"
          >
            <X className="w-4 h-4" strokeWidth={2} />
          </button>
        </SheetHeader>

        {/* Items */}
        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-4 px-6 py-12 text-center">
            <div className="w-20 h-20 rounded-2xl bg-muted flex items-center justify-center">
              <ShoppingBag
                className="w-9 h-9 text-muted-foreground"
                strokeWidth={1.25}
              />
            </div>
            <div>
              <p className="font-display text-base font-medium text-foreground mb-1">
                Your cart is empty
              </p>
              <p className="font-body text-sm text-muted-foreground">
                Add something beautiful to get started.
              </p>
            </div>
            <Button
              variant="outline"
              onClick={closeCart}
              className="mt-2 rounded-full font-body font-medium"
            >
              Continue Shopping
            </Button>
          </div>
        ) : (
          <>
            <ScrollArea className="flex-1 px-6">
              <div className="py-4 space-y-4">
                <AnimatePresence initial={false}>
                  {items.map((item, i) => (
                    <motion.div
                      key={item.product.id}
                      data-ocid={`cart.item.${i + 1}`}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20, height: 0, marginBottom: 0 }}
                      transition={{ duration: 0.25 }}
                      className="flex gap-3"
                    >
                      {/* Thumbnail */}
                      <div className="w-20 h-20 rounded-xl overflow-hidden bg-muted shrink-0">
                        <ProductImage
                          imageHint={item.product.imageHint}
                          name={item.product.name}
                          className="w-full h-full object-cover"
                          size={160}
                        />
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <h4 className="font-body text-sm font-medium text-foreground leading-tight mb-1 truncate">
                          {item.product.name}
                        </h4>
                        <p className="font-body text-sm font-semibold text-foreground mb-2">
                          {formatPrice(item.product.price * item.quantity)}
                        </p>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.product.id, item.quantity - 1)
                            }
                            className="w-6 h-6 rounded-full border border-border flex items-center justify-center text-foreground hover:bg-muted transition-colors"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3 h-3" strokeWidth={2.5} />
                          </button>
                          <span className="font-body text-sm font-semibold text-foreground w-5 text-center">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.product.id, item.quantity + 1)
                            }
                            disabled={item.quantity >= 10}
                            className="w-6 h-6 rounded-full border border-border flex items-center justify-center text-foreground hover:bg-muted transition-colors disabled:opacity-40"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3 h-3" strokeWidth={2.5} />
                          </button>

                          <button
                            type="button"
                            data-ocid={`cart.item.${i + 1}.delete_button`}
                            onClick={() => removeItem(item.product.id)}
                            className="ml-auto w-6 h-6 rounded-full flex items-center justify-center text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                            aria-label={`Remove ${item.product.name}`}
                          >
                            <Trash2
                              className="w-3.5 h-3.5"
                              strokeWidth={1.75}
                            />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </ScrollArea>

            {/* Footer */}
            <div className="border-t border-border px-6 py-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-body text-sm text-muted-foreground">
                  Subtotal
                </span>
                <span className="font-display text-xl font-semibold text-foreground">
                  {formatPrice(subtotal)}
                </span>
              </div>
              <p className="font-body text-xs text-muted-foreground">
                Shipping calculated at checkout
              </p>
              <Button
                data-ocid="cart.checkout_button"
                onClick={handleCheckout}
                className="w-full rounded-full py-3 font-body font-medium text-base bg-primary hover:bg-primary/90 text-primary-foreground transition-all duration-300"
                size="lg"
              >
                Checkout — {formatPrice(subtotal)}
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
