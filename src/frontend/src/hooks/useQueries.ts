import type { Product as FrontendProduct } from "@/types/shop";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Product as BackendProduct } from "../backend.d.ts";
import { useActor } from "./useActor";

// Convert backend product (bigint) to frontend product (number)
function toFrontendProduct(p: BackendProduct): FrontendProduct {
  return {
    id: Number(p.id),
    name: p.name,
    description: p.description,
    price: Number(p.price),
    category: p.category,
    imageHint: p.imageHint,
  };
}

// Convert frontend product form data to backend product (bigint)
function toBackendProduct(
  p: Omit<FrontendProduct, "id"> & { id?: number },
): BackendProduct {
  return {
    id: BigInt(p.id ?? 0),
    name: p.name,
    description: p.description,
    price: BigInt(Math.round(p.price)),
    category: p.category,
    imageHint: p.imageHint,
  };
}

// Fetch all products
export function useProducts() {
  const { actor, isFetching } = useActor();
  return useQuery<FrontendProduct[]>({
    queryKey: ["products"],
    queryFn: async () => {
      if (!actor) return [];
      const backendProducts = await actor.getProducts();
      return backendProducts.map(toFrontendProduct);
    },
    enabled: !!actor && !isFetching,
  });
}

// Check if caller is admin
export function useIsAdmin() {
  const { actor, isFetching } = useActor();
  return useQuery<boolean>({
    queryKey: ["isAdmin"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
  });
}

// Get caller user profile
export function useCallerProfile() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["callerProfile"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !isFetching,
  });
}

// Add product mutation
export function useAddProduct() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (product: Omit<FrontendProduct, "id">) => {
      if (!actor) throw new Error("Not authenticated");
      await actor.addProduct(toBackendProduct(product));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
  });
}

// Update product mutation
export function useUpdateProduct() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (product: FrontendProduct) => {
      if (!actor) throw new Error("Not authenticated");
      await actor.updateProduct(BigInt(product.id), toBackendProduct(product));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
  });
}

// Delete product mutation
export function useDeleteProduct() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      if (!actor) throw new Error("Not authenticated");
      await actor.deleteProduct(BigInt(id));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
  });
}

// Save user profile mutation
export function useSaveProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (name: string) => {
      if (!actor) throw new Error("Not authenticated");
      await actor.saveCallerUserProfile({ name });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["callerProfile"] });
    },
  });
}
