/* eslint-disable @typescript-eslint/no-unused-vars */
import {
  deleteFetcher,
  getFetcher,
  postFetcher,
  putFetcher,
} from "@/lib/api/AxiosInstance";
import type { SWRError } from "@/types/FetchingType";
import {
  ProductCategory,
  type CreateProductRequest,
  type Product,
  type ProductFilter,
  type UpdateProductRequest,
} from "@/types/ProductType";
import type { SWRConfiguration } from "swr";
import useSWR, { mutate } from "swr";
import useSWRMutation from "swr/mutation";

export function useApi<T>(
  url: string | null,
  config?: SWRConfiguration<T, SWRError>
): {
  data: T | undefined;
  error: SWRError | undefined;
  isLoading: boolean;
  isValidating: boolean;
  mutate: (data?: T | Promise<T> | ((data: T | undefined) => T | Promise<T>), opts?: boolean | { revalidate?: boolean; populateCache?: boolean }) => Promise<T | undefined>;
} {
  return useSWR<T, SWRError>(url, getFetcher, {
    revalidateOnFocus: false,
    revalidateOnReconnect: true,
    errorRetryCount: 3,
    errorRetryInterval: 2000,
    dedupingInterval: 3000,
    ...config,
  });
}

// Hook for all products
export function useGetProducts(config?: SWRConfiguration<Product[], SWRError>) {
  return useApi<Product[]>("/products", config);
}

// Hook for products with filtering
export function useGetProductsFiltered(
  filter?: ProductFilter,
  config?: SWRConfiguration<Product[], SWRError>
) {
  const queryParams = new URLSearchParams();

  if (filter?.category) queryParams.append("category", filter.category);
  if (filter?.minAvailability)
    queryParams.append("minAvailability", filter.minAvailability.toString());
  if (filter?.searchTerm) queryParams.append("search", filter.searchTerm);

  const queryString = queryParams.toString();
  const url = queryString ? `/products?${queryString}` : "/products";

  return useApi<Product[]>(url, config);
}

// Hook for single product by ID
export function useGetSingleProduct(
  id: string | null,
  config?: SWRConfiguration<Product, SWRError>
) {
  return useApi<Product>(id ? `/products/${id}` : null, config);
}

// Hook for products by category
export function useGetProductsByCategory(
  category: ProductCategory | null,
  config?: SWRConfiguration<Product[], SWRError>
) {
  return useApi<Product[]>(
    category ? `/products/category/${category}` : null,
    config
  );
}

// Hook for product availability check
export function useProductAvailability(
  productId: string | null,
  config?: SWRConfiguration<{ available: boolean; quantity: number }, SWRError>
) {
  return useApi<{ available: boolean; quantity: number }>(
    productId ? `/products/${productId}/availability` : null,
    config
  );
}

// Hook for creating products
export function useCreateProduct() {
  return useSWRMutation(
    "/products",
    async (url: string, { arg }: { arg: CreateProductRequest }) => {
      return postFetcher<Product, CreateProductRequest>(url, { arg });
    },
    {
      onSuccess: (data, key) => {
        // Revalidate products list after creation
        mutate("/products");
        mutate(`/products/category/${data.productDetails.productCategory}`);
        console.log("Product created successfully:", data);
      },
      onError: (error) => {
        console.error("Failed to create product:", error);
      },
    }
  );
}

// Hook for updating products
export function useUpdateProduct() {
  return useSWRMutation(
    "/products",
    async (
      url: string,
      { arg }: { arg: { id: string; data: UpdateProductRequest } }
    ) => {
      return putFetcher<Product, UpdateProductRequest>(`${url}/${arg.id}`, {
        arg: arg.data,
      });
    },
    {
      onSuccess: (data, key, config) => {
        // Get the arg from the configuration or use data properties
        const productId = data._id;
        // Revalidate the specific product, products list, and category
        mutate(`/products/${productId}`);
        mutate("/products");
        mutate(`/products/category/${data.productDetails.productCategory}`);
        console.log("Product updated successfully:", data);
      },
      onError: (error) => {
        console.error("Failed to update product:", error);
      },
    }
  );
}

// Hook for deleting products
export function useDeleteProduct() {
  return useSWRMutation(
    "/products",
    async (url: string, { arg: id }: { arg: string }) => {
      return deleteFetcher<void>(`${url}/${id}`);
    },
    {
      onSuccess: (data, key, config) => {
        // Since we can't easily get the id from config, we'll invalidate all related caches
        mutate("/products");
        // Also invalidate all category caches
        Object.values(ProductCategory).forEach((category) => {
          mutate(`/products/category/${category}`);
        });
        console.log("Product deleted successfully");
      },
      onError: (error) => {
        console.error("Failed to delete product:", error);
      },
    }
  );
}

// Hook for updating product availability
export function useUpdateProductAvailability() {
  return useSWRMutation(
    "/products",
    async (
      url: string,
      { arg }: { arg: { id: string; availability: number } }
    ) => {
      return putFetcher<
        Product,
        { productDetails: { productAvailability: number } }
      >(`${url}/${arg.id}`, {
        arg: {
          productDetails: {
            productAvailability: arg.availability,
          },
        },
      });
    },
    {
      onSuccess: (data, key, config) => {
        // Use data properties instead of config.arg
        const productId = data._id;
        // Revalidate related data
        mutate(`/products/${productId}`);
        mutate(`/products/${productId}/availability`);
        mutate("/products");
        console.log("Product availability updated successfully:", data);
      },
      onError: (error) => {
        console.error("Failed to update product availability:", error);
      },
    }
  );
}
