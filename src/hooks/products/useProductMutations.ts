import { productKeys } from "@/lib/api/QueryKeys";
import { productService } from "@/services/product.service";
import type { CreateProductRequest, Product, UpdateProductRequest } from "@/types/ProductType";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";


// Create product mutation
export function useCreateProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (product: CreateProductRequest) => productService.createProduct(product),
    onMutate: async (newProduct) => {
      // Cancel outgoing refetches
      await queryClient.cancelQueries({ queryKey: productKeys.lists() });

      // Snapshot previous value
      const previousProducts = queryClient.getQueryData(productKeys.lists());

      // Optimistically update
      queryClient.setQueryData(productKeys.lists(), (old: Product[] = []) => [
        ...old,
        { ...newProduct, _id: 'temp-id' } as Product,
      ]);

      return { previousProducts };
    },
    onError: (error, newProduct, context) => {
        void newProduct;
        console.log (`Create product mutation error- ${error}`)
      // Rollback on error
      if (context?.previousProducts) {
        queryClient.setQueryData(productKeys.lists(), context.previousProducts);
      }
      toast.error(`Failed to create product- ${error}`);
    },
    onSuccess: (data) => {
      toast.success(`Product created successfully- ${data}`);
    },
    onSettled: () => {
      // Refetch after mutation
      queryClient.invalidateQueries({ queryKey: productKeys.lists() });
    },
  });
}

// Update product mutation
export function useUpdateProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, updates }: { id: string; updates: UpdateProductRequest }) =>
      productService.updateProduct(id, updates),
    onMutate: async ({ id, updates }) => {
      await queryClient.cancelQueries({ queryKey: productKeys.detail(id) });

      const previousProduct = queryClient.getQueryData(productKeys.detail(id));

      queryClient.setQueryData(productKeys.detail(id), (old: Product | undefined) => {
        if (!old) return old;
        return {
          ...old,
          ...updates,
          productDetails: {
            ...old.productDetails,
            ...updates.productDetails,
          },
        };
      });

      return { previousProduct };
    },
    onError: (error, { id }, context) => {
        console.log (`Update product mutation error- ${error}`)
      if (context?.previousProduct) {
        queryClient.setQueryData(productKeys.detail(id), context.previousProduct);
      }
      toast.error(`Failed to update product- ${error}`);
    },
    onSuccess: (data, { id }) => {
        void id;
      toast.success(`Product updated successfully- ${data}`);
    },
    onSettled: (data, error, { id }) => {
        void data;
        console.log (`Update product mutation settled id- ${id} error- ${error}`)
      queryClient.invalidateQueries({ queryKey: productKeys.detail(id) });
      queryClient.invalidateQueries({ queryKey: productKeys.lists() });
    },
  });
}

// Delete product mutation
export function useDeleteProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => productService.deleteProduct(id),
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: productKeys.lists() });

      const previousProducts = queryClient.getQueryData(productKeys.lists());

      queryClient.setQueryData(productKeys.lists(), (old: Product[] = []) =>
        old.filter((product) => product._id !== id)
      );

      return { previousProducts };
    },
    onError: (error, id, context) => {
        void id;
        console.log (`Delete product mutation error- ${error}`)
      if (context?.previousProducts) {
        queryClient.setQueryData(productKeys.lists(), context.previousProducts);
      }
      toast.error(`Failed to delete product- ${error}`);
    },
    onSuccess: () => {
      toast.success('Product deleted successfully');
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: productKeys.lists() });
    },
  });
}

// Bulk update availability
export function useBulkUpdateAvailability() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ ids, availability }: { ids: string[]; availability: number }) =>
      productService.bulkUpdateAvailability(ids, availability),
    onSuccess: () => {
      toast.success('Products updated successfully');
      queryClient.invalidateQueries({ queryKey: productKeys.lists() });
    },
    onError: () => {
      toast.error('Failed to update products');
    },
  });
}

//console.log (` ${} ${}`)