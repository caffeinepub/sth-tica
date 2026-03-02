import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  useAddProduct,
  useDeleteProduct,
  useProducts,
  useUpdateProduct,
} from "@/hooks/useQueries";
import { PRODUCT_CATEGORIES } from "@/types/shop";
import type { Product } from "@/types/shop";
import {
  Loader2,
  PackageSearch,
  Pencil,
  Plus,
  Settings,
  Trash2,
  X,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

type Props = {
  open: boolean;
  onClose: () => void;
};

type ProductFormData = {
  name: string;
  description: string;
  price: string; // dollars as string for input
  category: string;
  imageHint: string;
};

const EMPTY_FORM: ProductFormData = {
  name: "",
  description: "",
  price: "",
  category: "Home Decor",
  imageHint: "",
};

type FormMode = { type: "add" } | { type: "edit"; product: Product };

export function AdminPanel({ open, onClose }: Props) {
  const { data: products = [], isLoading } = useProducts();
  const addProduct = useAddProduct();
  const updateProduct = useUpdateProduct();
  const deleteProduct = useDeleteProduct();

  const [formMode, setFormMode] = useState<FormMode | null>(null);
  const [form, setForm] = useState<ProductFormData>(EMPTY_FORM);
  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null);

  function openAddForm() {
    setForm(EMPTY_FORM);
    setFormMode({ type: "add" });
  }

  function openEditForm(product: Product) {
    setForm({
      name: product.name,
      description: product.description,
      price: (product.price / 100).toFixed(2),
      category: product.category,
      imageHint: product.imageHint,
    });
    setFormMode({ type: "edit", product });
  }

  function closeForm() {
    setFormMode(null);
    setForm(EMPTY_FORM);
  }

  async function handleFormSubmit(e: React.FormEvent) {
    e.preventDefault();
    const priceCents = Math.round(Number.parseFloat(form.price) * 100);
    if (Number.isNaN(priceCents) || priceCents <= 0) {
      toast.error("Please enter a valid price.");
      return;
    }

    try {
      if (formMode?.type === "add") {
        await addProduct.mutateAsync({
          name: form.name.trim(),
          description: form.description.trim(),
          price: priceCents,
          category: form.category,
          imageHint: form.imageHint.trim(),
        });
        toast.success("Product added successfully.");
      } else if (formMode?.type === "edit") {
        await updateProduct.mutateAsync({
          id: formMode.product.id,
          name: form.name.trim(),
          description: form.description.trim(),
          price: priceCents,
          category: form.category,
          imageHint: form.imageHint.trim(),
        });
        toast.success("Product updated successfully.");
      }
      closeForm();
    } catch {
      toast.error("Something went wrong. Please try again.");
    }
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    try {
      await deleteProduct.mutateAsync(deleteTarget.id);
      toast.success(`"${deleteTarget.name}" removed.`);
      setDeleteTarget(null);
    } catch {
      toast.error("Couldn't delete the product. Please try again.");
    }
  }

  const isMutating =
    addProduct.isPending || updateProduct.isPending || deleteProduct.isPending;

  return (
    <>
      {/* Admin Panel Sheet/Overlay */}
      <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
        <DialogContent
          data-ocid="admin.panel"
          className="max-w-3xl w-full h-[90vh] p-0 rounded-2xl border-border bg-card flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-border shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <Settings className="w-4 h-4 text-primary" strokeWidth={1.5} />
              </div>
              <div>
                <h2 className="font-display text-lg font-semibold text-foreground leading-tight">
                  Admin Panel
                </h2>
                <p className="font-body text-xs text-muted-foreground">
                  Manage your product catalogue
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button
                data-ocid="admin.add_product_button"
                onClick={openAddForm}
                size="sm"
                className="rounded-full font-body font-medium bg-primary hover:bg-primary/90 text-primary-foreground gap-1.5"
              >
                <Plus className="w-4 h-4" strokeWidth={2.5} />
                Add Product
              </Button>
              <button
                type="button"
                data-ocid="admin.close_button"
                onClick={onClose}
                className="w-8 h-8 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                aria-label="Close admin panel"
              >
                <X className="w-4 h-4" strokeWidth={2} />
              </button>
            </div>
          </div>

          {/* Content */}
          <ScrollArea className="flex-1">
            <div className="px-6 py-4">
              {isLoading ? (
                <div
                  data-ocid="products.loading_state"
                  className="flex items-center justify-center py-24"
                >
                  <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
                </div>
              ) : products.length === 0 ? (
                <div
                  data-ocid="admin.product.empty_state"
                  className="flex flex-col items-center justify-center gap-4 py-24 text-center"
                >
                  <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center">
                    <PackageSearch
                      className="w-7 h-7 text-muted-foreground"
                      strokeWidth={1.25}
                    />
                  </div>
                  <div>
                    <p className="font-display text-base font-semibold text-foreground mb-1">
                      No products yet
                    </p>
                    <p className="font-body text-sm text-muted-foreground">
                      Click "Add Product" to create your first item.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  {products.map((product, i) => (
                    <div
                      key={product.id}
                      data-ocid={`admin.product.item.${i + 1}`}
                      className="flex items-center gap-4 p-3 rounded-xl border border-border bg-background hover:bg-muted/40 transition-colors group"
                    >
                      {/* Product info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <p className="font-body text-sm font-semibold text-foreground truncate">
                            {product.name}
                          </p>
                          <span className="font-body text-xs text-muted-foreground shrink-0 px-2 py-0.5 rounded-full bg-muted">
                            {product.category}
                          </span>
                        </div>
                        <div className="flex items-center gap-3">
                          <p className="font-body text-xs text-muted-foreground truncate flex-1">
                            {product.description.slice(0, 80)}
                            {product.description.length > 80 ? "…" : ""}
                          </p>
                          <span className="font-body text-sm font-semibold text-primary shrink-0">
                            ${(product.price / 100).toFixed(2)}
                          </span>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          data-ocid={`admin.product.edit_button.${i + 1}`}
                          onClick={() => openEditForm(product)}
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                          aria-label={`Edit ${product.name}`}
                        >
                          <Pencil className="w-3.5 h-3.5" strokeWidth={2} />
                        </button>
                        <button
                          type="button"
                          data-ocid={`admin.product.delete_button.${i + 1}`}
                          onClick={() => setDeleteTarget(product)}
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                          aria-label={`Delete ${product.name}`}
                        >
                          <Trash2 className="w-3.5 h-3.5" strokeWidth={2} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </ScrollArea>
        </DialogContent>
      </Dialog>

      {/* Add/Edit Form Dialog */}
      <Dialog open={formMode !== null} onOpenChange={(v) => !v && closeForm()}>
        <DialogContent className="max-w-md rounded-2xl border-border bg-card p-0 overflow-hidden">
          <DialogHeader className="px-6 pt-6 pb-4 border-b border-border">
            <DialogTitle className="font-display text-xl font-semibold text-foreground">
              {formMode?.type === "add" ? "Add New Product" : "Edit Product"}
            </DialogTitle>
            <DialogDescription className="font-body text-sm text-muted-foreground">
              {formMode?.type === "add"
                ? "Fill in the details below to add a new item to your catalogue."
                : "Update the product details below."}
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleFormSubmit}>
            <ScrollArea className="max-h-[60vh]">
              <div className="px-6 py-5 space-y-4">
                {/* Name */}
                <div className="space-y-1.5">
                  <Label
                    htmlFor="product-name"
                    className="font-body text-sm font-medium text-foreground"
                  >
                    Name
                  </Label>
                  <Input
                    id="product-name"
                    data-ocid="admin.product_form.name_input"
                    type="text"
                    required
                    placeholder="e.g. Soy Wax Candle"
                    value={form.name}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, name: e.target.value }))
                    }
                    className="rounded-xl font-body h-10 border-border focus-visible:ring-primary/40"
                    maxLength={120}
                  />
                </div>

                {/* Description */}
                <div className="space-y-1.5">
                  <Label
                    htmlFor="product-description"
                    className="font-body text-sm font-medium text-foreground"
                  >
                    Description
                  </Label>
                  <Textarea
                    id="product-description"
                    data-ocid="admin.product_form.description_textarea"
                    required
                    placeholder="A short description of the product…"
                    value={form.description}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        description: e.target.value,
                      }))
                    }
                    className="rounded-xl font-body border-border focus-visible:ring-primary/40 resize-none min-h-[80px]"
                    maxLength={600}
                  />
                </div>

                {/* Price */}
                <div className="space-y-1.5">
                  <Label
                    htmlFor="product-price"
                    className="font-body text-sm font-medium text-foreground"
                  >
                    Price (USD)
                  </Label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 font-body text-sm text-muted-foreground">
                      $
                    </span>
                    <Input
                      id="product-price"
                      data-ocid="admin.product_form.price_input"
                      type="number"
                      required
                      placeholder="0.00"
                      min="0.01"
                      step="0.01"
                      value={form.price}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, price: e.target.value }))
                      }
                      className="rounded-xl font-body h-10 pl-7 border-border focus-visible:ring-primary/40"
                    />
                  </div>
                </div>

                {/* Category */}
                <div className="space-y-1.5">
                  <Label
                    htmlFor="product-category"
                    className="font-body text-sm font-medium text-foreground"
                  >
                    Category
                  </Label>
                  <Select
                    value={form.category}
                    onValueChange={(val) =>
                      setForm((prev) => ({ ...prev, category: val }))
                    }
                  >
                    <SelectTrigger
                      id="product-category"
                      data-ocid="admin.product_form.category_select"
                      className="rounded-xl font-body h-10 border-border focus:ring-primary/40"
                    >
                      <SelectValue placeholder="Choose a category" />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl border-border bg-popover">
                      {PRODUCT_CATEGORIES.map((cat) => (
                        <SelectItem
                          key={cat}
                          value={cat}
                          className="font-body text-sm"
                        >
                          {cat}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Image Hint */}
                <div className="space-y-1.5">
                  <Label
                    htmlFor="product-image-hint"
                    className="font-body text-sm font-medium text-foreground"
                  >
                    Image Hint
                  </Label>
                  <Input
                    id="product-image-hint"
                    data-ocid="admin.product_form.imagehint_input"
                    type="text"
                    required
                    placeholder="e.g. candle, vase, journal"
                    value={form.imageHint}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        imageHint: e.target.value,
                      }))
                    }
                    className="rounded-xl font-body h-10 border-border focus-visible:ring-primary/40"
                    maxLength={80}
                  />
                  <p className="font-body text-xs text-muted-foreground">
                    A keyword used to find the product image (e.g. "candle",
                    "vase").
                  </p>
                </div>
              </div>
            </ScrollArea>

            <DialogFooter className="px-6 py-4 border-t border-border flex gap-2">
              <Button
                type="button"
                data-ocid="admin.product_form.cancel_button"
                variant="outline"
                onClick={closeForm}
                disabled={isMutating}
                className="rounded-full font-body font-medium flex-1"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                data-ocid="admin.product_form.submit_button"
                disabled={isMutating}
                className="rounded-full font-body font-medium flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                {isMutating ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    {formMode?.type === "add" ? "Adding…" : "Saving…"}
                  </>
                ) : formMode?.type === "add" ? (
                  "Add Product"
                ) : (
                  "Save Changes"
                )}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={deleteTarget !== null}
        onOpenChange={(v) => !v && setDeleteTarget(null)}
      >
        <DialogContent className="max-w-sm rounded-2xl border-border bg-card p-6">
          <DialogHeader>
            <DialogTitle className="font-display text-lg font-semibold text-foreground">
              Remove product?
            </DialogTitle>
            <DialogDescription className="font-body text-sm text-muted-foreground mt-1">
              This will permanently remove{" "}
              <span className="font-semibold text-foreground">
                "{deleteTarget?.name}"
              </span>{" "}
              from your catalogue. This cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="mt-5 flex gap-2">
            <Button
              type="button"
              data-ocid="admin.delete_cancel_button"
              variant="outline"
              onClick={() => setDeleteTarget(null)}
              disabled={deleteProduct.isPending}
              className="rounded-full font-body font-medium flex-1"
            >
              Cancel
            </Button>
            <Button
              type="button"
              data-ocid="admin.delete_confirm_button"
              onClick={handleDelete}
              disabled={deleteProduct.isPending}
              className="rounded-full font-body font-medium flex-1 bg-destructive hover:bg-destructive/90 text-destructive-foreground"
            >
              {deleteProduct.isPending ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Removing…
                </>
              ) : (
                "Remove"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
